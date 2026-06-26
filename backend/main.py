import os
import logging
from typing import Optional
from fastapi import FastAPI, UploadFile, File, Form, Header, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pypdf import PdfReader
import io

from agents.orchestrator import run_multi_agent_pipeline

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = FastAPI(title="AI Resume Analyser Multi-Agent Backend")

# Setup CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For local development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def extract_text_from_pdf_bytes(pdf_bytes: bytes) -> str:
    """
    Extracts plain text from PDF bytes using pypdf.
    """
    try:
        reader = PdfReader(io.BytesIO(pdf_bytes))
        text = ""
        for page_num, page in enumerate(reader.pages):
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
        return text
    except Exception as e:
        logger.error(f"Failed to parse PDF bytes: {e}")
        raise HTTPException(status_code=400, detail=f"Error parsing PDF: {str(e)}")

@app.get("/")
def read_root():
    return {"status": "healthy", "service": "AI Resume Analyser Backend"}

@app.post("/api/analyze")
async def analyze_resume(
    file: Optional[UploadFile] = File(None),
    resume_text: Optional[str] = Form(None),
    jd_text: str = Form(...),
    template: Optional[str] = Form(None),
    x_gemini_key: Optional[str] = Header(None)
):
    """
    Endpoint to analyze a resume (PDF file or raw text) against a target job description.
    """
    content = ""
    
    # Check if file uploaded
    if file:
        logger.info(f"Received file: {file.filename}")
        if not file.filename.lower().endswith(".pdf"):
            raise HTTPException(status_code=400, detail="Only PDF files are supported.")
        file_bytes = await file.read()
        content = extract_text_from_pdf_bytes(file_bytes)
    elif resume_text:
        logger.info("Received raw resume text")
        content = resume_text
    else:
        raise HTTPException(
            status_code=400, 
            detail="Please provide a resume PDF file upload or direct resume text."
        )
        
    if not content.strip():
        raise HTTPException(status_code=400, detail="Extracted resume text is empty.")
        
    # Trigger multi-agent analysis pipeline
    logger.info(f"Running pipeline. Job Description Length: {len(jd_text)}. Template: {template}")
    result = await run_multi_agent_pipeline(content, jd_text, template or "minimalist", api_key=x_gemini_key)
    
    return result

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
