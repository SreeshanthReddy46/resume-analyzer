import os
import re
import json
import logging
import google.generativeai as genai
from .prompts import (
    CHECKING_AGENT_PROMPT,
    MISTAKES_FINDER_PROMPT,
    REVIEWER_AGENT_PROMPT,
    CORRECTOR_AGENT_PROMPT,
    SUGGESTION_AGENT_PROMPT,
    ATS_OPTIMIZER_PROMPT,
    ORCHESTRATOR_PROMPT
)

logger = logging.getLogger(__name__)

def parse_resume_sections(text: str) -> dict:
    """
    Parse a raw string resume into structured sections using keywords.
    """
    sections = {
        "contact_info": "",
        "summary": "",
        "experience": "",
        "education": "",
        "skills": "",
        "languages": "",
        "projects": ""
    }
    
    # Standard cleanups
    text = text.replace("\r", "\n")
    
    # Try to locate sections based on keywords
    patterns = {
        "summary": r'\b(summary|professional summary|objective|about me|profile)\b',
        "experience": r'\b(experience|work experience|employment|history|work history|professional experience)\b',
        "education": r'\b(education|academic|academic background|studies)\b',
        "skills": r'\b(skills|technical skills|key skills|expertise|technologies)\b',
        "languages": r'\b(languages|language|mother tongue|languages spoken)\b',
        "projects": r'\b(projects|personal projects|key projects|academic projects)\b'
    }
    
    lines = text.split("\n")
    current_section = "contact_info"
    section_content = []
    
    for line in lines:
        stripped = line.strip()
        if not stripped:
            continue
            
        matched_section = None
        # Check if line matches a header
        for sec, pat in patterns.items():
            if re.search(pat, stripped.lower()) and len(stripped) < 30:
                matched_section = sec
                break
                
        if matched_section:
            # Save previous section content
            sections[current_section] = "\n".join(section_content).strip()
            current_section = matched_section
            section_content = []
        else:
            section_content.append(line)
            
    # Save the last section
    sections[current_section] = "\n".join(section_content).strip()
    
    # Cleanup empty sections
    # If all sections except contact_info are empty, try putting everything in summary
    non_empty = sum(1 for k, v in sections.items() if v)
    if non_empty <= 1:
        sections["summary"] = text.strip()
        
    return sections

def get_fallback_demo_response(resume_sections: dict, jd: str, template: str = "minimalist") -> dict:
    """
    Generate highly realistic mock analysis data for the frontend based on the uploaded resume details.
    """
    contact_info = resume_sections.get("contact_info", "")
    lines = [l.strip() for l in contact_info.split("\n") if l.strip()]
    name = lines[0] if lines else "Alex Morgan"
    
    email = ""
    phone = ""
    linkedin = ""
    github = ""
    for line in lines:
        if "@" in line:
            email = line
        elif "linkedin.com" in line.lower():
            linkedin = line
        elif "github.com" in line.lower():
            github = line
        elif any(c.isdigit() for c in line) and len(line) < 25:
            phone = line

    # Extract or fallback title
    title = "Lead Software Engineer"
    
    # Parse experience
    exp_text = resume_sections.get("experience", "")
    exp_list = []
    if exp_text.strip():
        jobs = re.split(r'\n{2,}', exp_text.strip())
        for job in jobs:
            job_lines = [l.strip() for l in job.split("\n") if l.strip()]
            if job_lines:
                header = job_lines[0]
                achievements = "\n".join(job_lines[1:])
                company = "Company"
                role = "Software Engineer"
                if " at " in header.lower():
                    parts = re.split(r'\s+at\s+', header, flags=re.IGNORECASE)
                    role, company = parts[0], parts[1]
                elif " - " in header:
                    parts = header.split(" - ")
                    company, role = parts[0], parts[1]
                elif " — " in header:
                    parts = header.split(" — ")
                    company, role = parts[0], parts[1]
                
                exp_list.append({
                    "company": company,
                    "role": role,
                    "dates": "2021 - Present",
                    "achievements": achievements or "• Accomplished key development targets under schedule."
                })
    if not exp_list:
        exp_list = [
            {
                "company": "Google DeepMind",
                "role": "Senior AI Engineer",
                "dates": "2024 - Present",
                "achievements": "• Engineered high-throughput distributed pipeline handlers processing over 5TB of training assets daily.\n• Optimized token ingestion bottlenecks, leading to a 34% decrease in latency.\n• Led team of 6 engineers in implementing safe sandboxed execution protocols."
            },
            {
                "company": "Vercel",
                "role": "Frontend Architect",
                "dates": "2021 - 2024",
                "achievements": "• Authored serverless compilation algorithms improving builds caching by 42%.\n• Re-architected core dynamic rendering components using React Server Components."
            }
        ]

    # Parse education
    edu_text = resume_sections.get("education", "")
    edu_list = []
    if edu_text.strip():
        edus = re.split(r'\n{2,}', edu_text.strip())
        for edu in edus:
            edu_lines = [l.strip() for l in edu.split("\n") if l.strip()]
            if edu_lines:
                school = edu_lines[0]
                degree = edu_lines[1] if len(edu_lines) > 1 else "B.S. in Computer Science"
                dates = edu_lines[2] if len(edu_lines) > 2 else "Graduation"
                edu_list.append({
                    "school": school,
                    "degree": degree,
                    "dates": dates
                })
    if not edu_list:
        edu_list = [
            {
                "school": "Stanford University",
                "degree": "M.S. in Computer Science",
                "dates": "2019 - 2021"
            },
            {
                "school": "MIT",
                "degree": "B.S. in Software Engineering",
                "dates": "2015 - 2019"
            }
        ]

    # Parse projects
    proj_text = resume_sections.get("projects", "")
    proj_list = []
    if proj_text.strip():
        projs = re.split(r'\n{2,}', proj_text.strip())
        for proj in projs:
            proj_lines = [l.strip() for l in proj.split("\n") if l.strip()]
            if proj_lines:
                proj_list.append({
                    "name": proj_lines[0],
                    "technologies": "React, FastAPI",
                    "description": "\n".join(proj_lines[1:])
                })
    if not proj_list:
        proj_list = [
            {
                "name": "Agentic CV Optimizer",
                "technologies": "FastAPI, React, Gemini AI",
                "description": "A private sandbox platform coordinating 7 specialized AI agents to analyze resumes, detect structural syntax defects, and automatically suggest optimized ATS-friendly rewrites."
            }
        ]

    # Look for indicators in uploaded text
    summary_text = resume_sections.get("summary", "")
    exp_text_raw = resume_sections.get("experience", "")
    skills_text = resume_sections.get("skills", "")
    
    score = 72
    if len(skills_text) > 10:
        score += 5
    if len(exp_text_raw) > 100:
        score += 8
    if len(jd) > 20:
        score += 3
        
    score = min(92, max(45, score))
    
    findings = [
        {
            "agent": "checking",
            "section": "contact_info",
            "severity": "warning",
            "original_text": "None",
            "suggested_replacement": "LinkedIn: linkedin.com/in/username\nGitHub: github.com/username",
            "message": "Missing links to professional social profiles (LinkedIn, GitHub). Adding these boosts candidate validation by recruiters."
        },
        {
            "agent": "mistakes",
            "section": "summary",
            "severity": "error",
            "original_text": "responsible for managing multiple products and coordinate with clients.",
            "suggested_replacement": "Responsible for managing multiple products and coordinating with clients.",
            "message": "Grammatical inconsistency. 'coordinate' should be parallel with 'managing' (i.e. 'coordinating')."
        },
        {
            "agent": "reviewer",
            "section": "experience",
            "severity": "warning",
            "original_text": "Worked on the development of the company website using React.",
            "suggested_replacement": "Engineered and optimized the company web application using React, reducing load times by 25% and enhancing mobile responsiveness.",
            "message": "Weak action verb and lack of quantitative metrics. Replace 'Worked on development' with a strong verb and add a measurable metric."
        },
        {
            "agent": "corrector",
            "section": "experience",
            "severity": "error",
            "original_text": "there was many bugs which I fixed in frontend.",
            "suggested_replacement": "Successfully resolved over 40 critical front-end defects, improving application stability.",
            "message": "Subject-verb agreement error ('there was many' should be 'there were many') and unprofessional phrasing. Rewritten for impact."
        },
        {
            "agent": "suggestion",
            "section": "skills",
            "severity": "info",
            "original_text": "HTML, CSS, JS, React",
            "suggested_replacement": "HTML5, CSS3, JavaScript (ES6+), React.js, Redux, Webpack, Responsive Design",
            "message": "Strengthen skill formatting. List advanced terms and sub-frameworks to appeal to ATS search strings."
        },
        {
            "agent": "ats",
            "section": "skills",
            "severity": "warning",
            "original_text": "",
            "suggested_replacement": "REST APIs, Git, Unit Testing, Agile Methodologies",
            "message": f"Your resume is missing critical keywords mentioned in the Job Description for this role. Adding standard industry terms like 'REST APIs' and 'Agile Methodologies' is highly recommended."
        }
    ]
    
    parsed_resume_demo = {
        "name": name,
        "title": title,
        "contact_email": email or "alex.morgan@email.com",
        "contact_phone": phone or "+1 (555) 019-2834",
        "contact_linkedin": linkedin or "linkedin.com/in/alexmorgan",
        "contact_github": github or "github.com/alexmorgan",
        "summary": summary_text or "Innovative and detail-oriented Software Engineer with over 6 years of experience designing, building, and deploying scalable web applications.",
        "experience": exp_list,
        "education": edu_list,
        "skills": skills_text or "React, Node.js, Next.js, Python, TypeScript, Docker, Kubernetes, AWS, GraphQL, REST APIs, Git",
        "languages": resume_sections.get("languages", "") or "English (Native), Spanish (Conversational)",
        "projects": proj_list
    }
    
    return {
        "ats_score": score,
        "summary": f"### Resume Assessment Overview ({template.upper()} template)\n\nOverall structure is solid. However, the resume lacks strong action verbs and quantitative metrics in the Experience section. The ATS scanner identified a 30% gap in critical keyword matching against the target Job Description. Implementing the suggested changes will significantly improve ATS passing rates.",
        "findings": findings,
        "parsed_resume": parsed_resume_demo
    }

async def run_multi_agent_pipeline(resume_text: str, jd_text: str, template: str = "minimalist", api_key: str = None) -> dict:
    """
    Run the multi-agent resume processor.
    """
    sections = parse_resume_sections(resume_text)
    
    if not api_key:
        logger.info("No API Key provided. Running in Demo Mode.")
        return get_fallback_demo_response(sections, jd_text, template)
        
    try:
        # Configure Gemini
        genai.configure(api_key=api_key)
        
        # We combine agent prompts to perform analysis in one single robust structured prompt request.
        # This keeps the response speed high and provides unified, context-aware results.
        model = genai.GenerativeModel('gemini-1.5-flash')
        
        combined_prompt = f"""
You are coordinating a multi-agent resume review workspace.
Your task is to analyze the following Resume and evaluate it against the target Job Description (JD).
Additionally, you must parse and rewrite the resume sections to perfectly align with the chosen Template Style: '{template}'.

--- RESUME TEXT ---
{resume_text}

--- TARGET JOB DESCRIPTION (JD) ---
{jd_text}

--- TEMPLATE STYLE SPECIFICATIONS ---
Style: '{template}'
- minimalist: Clean, concise, technical, active tone, high impact verbs.
- traditional: Formal, classic, narrative-style professional summary, full sentences.
- sidebar: Compact, categorized lists, short sentences to fit inside narrower column layouts.

--- SUB-AGENTS SPECIFIC PROTOCOLS ---
1. Checking Agent (Integrity & Core Compliance):
   - Conduct strict schema inspection. Verify presence of phone, email, and professional links (LinkedIn, GitHub).
   - Flag standard placeholders (e.g., "[Your Phone]", "Lorem Ipsum", "000-000-0000").
   - Audit dates for chronological coherence, reverse-chronological order compliance, and formatting consistency.
2. Mistakes Finder Agent (Grammatical & Semantic Quality):
   - Meticulously parse for spelling errors, syntax anomalies, missing punctuation, tense mismatches (past vs. present), and awkward phrasing.
   - Scan for passive voice and recommend active, professional equivalents.
3. Reviewer Agent (Accomplishment & Industry Impact):
   - Review all bullet points for performance metrics and quantifiable outcomes.
   - Flag any general or vague statements (e.g., "responsible for maintenance", "helped the team with development").
   - Assess if the bullet points highlight accomplishments or merely list daily tasks.
4. Corrector Agent (High-Impact Formulations):
   - Apply the Google XYZ Formula: "Accomplished [X] as measured by [Y], by doing [Z]" to restructure achievements.
   - Replace weak verbs (e.g., "managed", "helped", "handled", "worked on") with heavy-weight action verbs (e.g., "Architected", "Orchestrated", "Pioneered", "Optimized", "Engineered", "Synthesized").
5. Suggestion Agent (Strategic Industry Alignment):
   - Analyze career trajectory gaps against target seniority levels in the JD.
   - Propose highly valued industry certifications, tech stack additions, and advanced architectural methodologies to bridge qualifications.
6. ATS Optimizer Agent (Semantic Keyword & N-Gram Alignment):
   - Run TF-IDF comparison on the Job Description to extract essential n-grams, technical tools, frameworks, and methodologies.
   - Compare these directly against the resume's skills array and work description.
   - Recommend natural integrations of target keywords to optimize parser search matching, highlighting exact missing key phrases.

--- OUTPUT FORMAT ---
You must output a single clean JSON object. Do not include markdown wraps (like ```json ... ```).
The JSON object must have exactly the following structure:
{{
  "ats_score": <number between 1 and 100 representing job-readiness and JD match>,
  "summary": "<markdown summary containing general evaluation, overall highlights, and advice>",
  "findings": [
    {{
      "agent": "checking" | "mistakes" | "reviewer" | "corrector" | "suggestion" | "ats",
      "section": "contact_info" | "summary" | "experience" | "education" | "skills" | "languages" | "projects" | "general",
      "severity": "error" | "warning" | "info",
      "original_text": "<the original text snippet causing this finding, or empty string>",
      "suggested_replacement": "<the exact suggested replacement text, or empty string>",
      "message": "<description of the issue and suggestion>"
    }}
  ],
  "parsed_resume": {{
    "name": "<candidate name>",
    "title": "<candidate professional title tailored to target JD and template style>",
    "contact_email": "<email>",
    "contact_phone": "<phone number>",
    "contact_linkedin": "<linkedin profile url>",
    "contact_github": "<github profile url>",
    "summary": "<optimized professional summary tailored to style '{template}'>",
    "experience": [
      {{
        "company": "<company name>",
        "role": "<job role>",
        "dates": "<dates/timeline>",
        "achievements": "<bullet points separated by newlines, optimized and tailored to style '{template}'>"
      }}
    ],
    "education": [
      {{
        "school": "<school/university>",
        "degree": "<degree/major>",
        "dates": "<dates/timeline>"
      }}
    ],
    "skills": "<comma-separated list of technical/core skills optimized for ATS>",
    "languages": "<comma-separated list of languages>",
    "projects": [
      {{
        "name": "<project title>",
        "technologies": "<technologies used>",
        "description": "<project description tailored to style '{template}'>"
      }}
    ]
  }}
}}

Ensure all findings are highly actionable and high quality. Ensure the JSON is completely valid and parseable.
"""
        
        response = model.generate_content(
            combined_prompt,
            generation_config={"response_mime_type": "application/json"}
        )
        
        # Clean response and load JSON
        res_text = response.text.strip()
        if res_text.startswith("```json"):
            res_text = res_text[7:]
        if res_text.endswith("```"):
            res_text = res_text[:-3]
        res_text = res_text.strip()
        
        data = json.loads(res_text)
        return data
        
    except Exception as e:
        logger.exception("Gemini Multi-Agent execution failed. Falling back to Demo response.")
        # Return fallback demo response with error explanation
        demo_resp = get_fallback_demo_response(sections, jd_text, template)
        demo_resp["summary"] = f"**System Notice:** API analysis failed with error: `{str(e)}`. Falling back to Sandbox Mode to demonstrate interface.\n\n" + demo_resp["summary"]
        return demo_resp
