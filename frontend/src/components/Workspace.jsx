import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { gsap } from 'gsap';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';
import { 
  Upload, FileText, ArrowLeft, Key, Plus, Trash, Check, AlertTriangle, 
  Sparkles, FileSearch, CheckCircle2, ShieldAlert, Cpu, RefreshCw, PenTool,
  Printer, Play, CheckSquare, HelpCircle
} from 'lucide-react';

const previewContainerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1
    }
  }
};

const previewItemVariants = {
  hidden: { opacity: 0, y: 15 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { 
      type: 'spring', 
      stiffness: 100, 
      damping: 15 
    } 
  }
};

export default function Workspace({ 
  setView, 
  currentTemplate, 
  setCurrentTemplate, 
  file, 
  setFile, 
  resumeText, 
  setResumeText, 
  jdText, 
  setJdText, 
  analysisResult, 
  setAnalysisResult, 
  resumeData, 
  setResumeData 
}) {
  // Config & State
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('GEMINI_API_KEY') || '');
  const [showKeyModal, setShowKeyModal] = useState(false);
  
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [logs, setLogs] = useState([]);
  
  const [activeTab, setActiveTab] = useState('edit'); // 'edit' or 'preview'
  const [activeHighlight, setActiveHighlight] = useState(null);
  const [showScanAnimation, setShowScanAnimation] = useState(false);

  const loadingTerminalRef = useRef(null);

  // Auto-scroll loading logs
  useEffect(() => {
    if (loadingTerminalRef.current) {
      loadingTerminalRef.current.scrollTop = loadingTerminalRef.current.scrollHeight;
    }
  }, [logs]);

  // Handle API Key save
  const saveApiKey = (key) => {
    setApiKey(key);
    localStorage.setItem('GEMINI_API_KEY', key);
    setShowKeyModal(false);
  };

  // Mock logging timeline triggers
  const runLoadingSimulator = (callback) => {
    setLogs([]);
    const stepMessages = [
      { sender: 'System', text: 'Initializing secure file stream reader...' },
      { sender: 'Checking Agent', text: 'Initiating scan of document structure and metadata...' },
      { sender: 'Checking Agent', text: 'Structure scanned. Validating section header frequencies...' },
      { sender: 'Mistakes Finder', text: 'Reading tokens. Auditing vocabulary matching tables...' },
      { sender: 'Reviewer Agent', text: 'Parsing achievements. Evaluating metrics density...' },
      { sender: 'ATS Optimizer', text: 'Cross-checking skills array against Job Description specifications...' },
      { sender: 'ATS Optimizer', text: 'Calculated critical keyword gaps...' },
      { sender: 'Corrector Agent', text: 'Formulating exact corrections for identified defects...' },
      { sender: 'Orchestrator', text: 'Aggregating sub-agent payloads and rendering final draft structure...' },
      { sender: 'System', text: 'Workspace load complete. Syncing changes.' }
    ];

    let current = 0;
    const interval = setInterval(() => {
      if (current < stepMessages.length) {
        const msg = stepMessages[current];
        const logLine = `${msg.sender}: ${msg.text}`;
        setLogs(prev => [...prev, logLine]);
        setLoadingStep(current);
        current++;
      } else {
        clearInterval(interval);
        callback();
      }
    }, 850);
  };

  // Run PDF Analysis
  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!file && !resumeText.trim()) {
      alert("Please upload a PDF or copy-paste your resume text.");
      return;
    }
    if (!jdText.trim()) {
      alert("Please specify the target Job Description to focus the agents.");
      return;
    }

    setIsLoading(true);
    
    // Start logging animations
    runLoadingSimulator(async () => {
      const formData = new FormData();
      if (file) {
        formData.append('file', file);
      } else {
        formData.append('resume_text', resumeText);
      }
      formData.append('jd_text', jdText);
      formData.append('template', currentTemplate);

      try {
        const response = await fetch('http://127.0.0.1:8000/api/analyze', {
          method: 'POST',
          headers: apiKey ? { 'X-Gemini-Key': apiKey } : {},
          body: formData
        });

        if (!response.ok) {
          throw new Error('API server returned an error');
        }

        const data = await response.json();
        setAnalysisResult(data);
        
        // Populate parsed resume fields into editor state
        if (data.parsed_resume) {
          const parsed = data.parsed_resume;
          setResumeData({
            name: parsed.name || '',
            title: parsed.title || '',
            contact_email: parsed.contact_email || '',
            contact_phone: parsed.contact_phone || '',
            contact_linkedin: parsed.contact_linkedin || '',
            contact_github: parsed.contact_github || '',
            summary: parsed.summary || '',
            experience: Array.isArray(parsed.experience) ? parsed.experience : [],
            education: Array.isArray(parsed.education) ? parsed.education : [],
            skills: parsed.skills || '',
            projects: Array.isArray(parsed.projects) ? parsed.projects : [],
            languages: parsed.languages || ''
          });
        }
        
        // Trigger visual layout entry sweep animation
        setShowScanAnimation(true);
        setActiveTab('preview');
        setTimeout(() => {
          setShowScanAnimation(false);
        }, 3000);
      } catch (err) {
        console.error(err);
        alert("Failed to analyze resume. Please verify the Python backend is running.");
      } finally {
        setIsLoading(false);
      }
    });
  };

  // Form field editors
  const handleInputChange = (field, val) => {
    setResumeData(prev => ({ ...prev, [field]: val }));
  };

  const handleArrayChange = (type, index, field, val) => {
    setResumeData(prev => {
      const arr = [...(prev[type] || [])];
      arr[index] = { ...arr[index], [field]: val };
      return { ...prev, [type]: arr };
    });
  };

  const addArrayItem = (type) => {
    setResumeData(prev => {
      const newItem = type === 'experience' 
        ? { company: '', role: '', dates: '', achievements: '' }
        : type === 'education'
        ? { school: '', degree: '', dates: '' }
        : { name: '', technologies: '', description: '' };
      return { ...prev, [type]: [...(prev[type] || []), newItem] };
    });
  };

  const removeArrayItem = (type, index) => {
    setResumeData(prev => {
      const arr = [...(prev[type] || [])];
      arr.splice(index, 1);
      return { ...prev, [type]: arr };
    });
  };

  // Apply Agent suggestions directly to fields
  const applySuggestion = (section, originalText, suggestedReplacement) => {
    if (!suggestedReplacement || suggestedReplacement === "None") return;

    setResumeData(prev => {
      const updated = { ...prev };
      
      if (section === 'summary') {
        const currentSummary = updated.summary || '';
        updated.summary = currentSummary.includes(originalText) 
          ? currentSummary.replace(originalText, suggestedReplacement)
          : suggestedReplacement;
      } else if (section === 'skills') {
        const currentSkills = updated.skills || '';
        updated.skills = currentSkills.includes(originalText)
          ? currentSkills.replace(originalText, suggestedReplacement)
          : suggestedReplacement;
      } else if (section === 'contact_info') {
        if (suggestedReplacement.includes('LinkedIn')) {
          const lines = suggestedReplacement.split('\n');
          lines.forEach(l => {
            if (l.toLowerCase().includes('linkedin.com')) updated.contact_linkedin = l.replace('LinkedIn:', '').trim();
            if (l.toLowerCase().includes('github.com')) updated.contact_github = l.replace('GitHub:', '').trim();
          });
        }
      } else if (section === 'experience') {
        updated.experience = (updated.experience || []).map(exp => {
          if (exp.achievements && exp.achievements.includes(originalText)) {
            return { ...exp, achievements: exp.achievements.replace(originalText, suggestedReplacement) };
          }
          // If match fails, add replace fallback for first item
          return exp;
        });
      } else if (section === 'projects') {
        updated.projects = (updated.projects || []).map(proj => {
          if (proj.description && proj.description.includes(originalText)) {
            return { ...proj, description: proj.description.replace(originalText, suggestedReplacement) };
          }
          return proj;
        });
      }
      return updated;
    });

    // Clear applied suggestion from list
    setAnalysisResult(prev => {
      const findings = prev.findings || [];
      const updatedFindings = findings.filter(f => f.original_text !== originalText);
      return { ...prev, findings: updatedFindings };
    });
  };

  // Trigger browser print
  const handlePrint = () => {
    window.print();
  };

  const getSeverityIcon = (sev) => {
    switch(sev) {
      case 'error': return <ShieldAlert size={14} style={{ color: '#ff4444' }} />;
      case 'warning': return <AlertTriangle size={14} style={{ color: '#ffaa00' }} />;
      default: return <Sparkles size={14} style={{ color: '#ffffff' }} />;
    }
  };

  const renderHighlightableText = (text, sectionKey) => {
    if (!text || !analysisResult || !Array.isArray(analysisResult.findings)) return text;
    
    const sectionFindings = analysisResult.findings.filter(
      f => f && f.section === sectionKey && f.original_text && f.original_text !== "None" && f.original_text !== ""
    );
    
    if (sectionFindings.length === 0) return text;
    
    let parts = [{ text, isMatch: false, finding: null }];
    
    sectionFindings.forEach(finding => {
      const target = finding.original_text;
      const newParts = [];
      
      parts.forEach(part => {
        if (part.isMatch) {
          newParts.push(part);
          return;
        }
        
        let startIdx = part.text.indexOf(target);
        if (startIdx === -1) {
          newParts.push(part);
          return;
        }
        
        let remaining = part.text;
        while (startIdx !== -1) {
          if (startIdx > 0) {
            newParts.push({ text: remaining.slice(0, startIdx), isMatch: false, finding: null });
          }
          newParts.push({ text: target, isMatch: true, finding });
          remaining = remaining.slice(startIdx + target.length);
          startIdx = remaining.indexOf(target);
        }
        if (remaining.length > 0) {
          newParts.push({ text: remaining, isMatch: false, finding: null });
        }
      });
      parts = newParts;
    });
    
    return (
      <>
        {parts.map((part, index) => {
          if (part.isMatch) {
            return (
              <span 
                key={index} 
                className="red-underlined-highlight"
                style={{
                  borderBottom: '2px dashed #ff4444',
                  backgroundColor: 'rgba(255, 68, 68, 0.08)',
                  cursor: 'pointer',
                  color: '#d32f2f',
                  padding: '0 2px'
                }}
                onClick={() => {
                  setActiveHighlight({
                    section: sectionKey,
                    originalText: part.text,
                    suggestedReplacement: part.finding.suggested_replacement,
                    message: part.finding.message,
                    customText: part.text
                  });
                }}
                title={part.finding.message}
              >
                {part.text}
              </span>
            );
          }
          return part.text;
        })}
      </>
    );
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--bg-primary)',
      color: '#ffffff',
      paddingTop: '90px',
      paddingBottom: '2rem'
    }}>
      <div className="workspace-container">
        {/* Header bar */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #111111',
          paddingBottom: '1.5rem',
          marginBottom: '2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button 
              onClick={() => setView('landing')} 
              style={{
                background: 'none',
                border: 'none',
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.8rem'
              }}
            >
              <ArrowLeft size={16} /> RETURN HOME
            </button>
            <div style={{ color: '#222' }}>|</div>
            <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', fontWeight: 'bold' }}>
              AGENT_WORKSPACE_CONSOLE
            </h2>
          </div>

          <button 
            className="btn-secondary" 
            onClick={() => setShowKeyModal(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.5rem 1rem' }}
          >
            <Key size={14} /> {apiKey ? 'GEMINI_CONNECTED' : 'CONNECT GEMINI'}
          </button>
        </div>

        {/* Workspace views */}
        <AnimatePresence mode="wait">
          
          {/* UPLOAD STAGE */}
          {!isLoading && !analysisResult && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              style={{ maxWidth: '800px', margin: '2rem auto' }}
            >
              <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', letterSpacing: '0.5px' }}>
                  FILE_INGESTION_MODULE
                </h3>

                <form onSubmit={handleAnalyze} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {/* File Dropzone */}
                  <div style={{
                    border: file ? '1px solid #333' : '1px dashed #222',
                    padding: file ? '2rem 1.5rem' : '3rem 2rem',
                    textAlign: 'center',
                    cursor: file ? 'default' : 'pointer',
                    backgroundColor: '#030303',
                    transition: 'border-color 0.2s, padding 0.2s',
                    position: 'relative',
                    overflow: 'hidden'
                  }}
                  onDragOver={(e) => { 
                    if (!file) {
                      e.preventDefault(); 
                      e.currentTarget.style.borderColor = '#555'; 
                    }
                  }}
                  onDragLeave={(e) => { 
                    if (!file) {
                      e.currentTarget.style.borderColor = '#222'; 
                    }
                  }}
                  onDrop={(e) => {
                    if (!file) {
                      e.preventDefault();
                      e.currentTarget.style.borderColor = '#222';
                      const droppedFile = e.dataTransfer.files[0];
                      if (droppedFile && droppedFile.type === 'application/pdf') {
                        setFile(droppedFile);
                      } else {
                        alert("Please upload a PDF file.");
                      }
                    }
                  }}
                  >
                    {!file && (
                      <input 
                        type="file" 
                        accept=".pdf" 
                        onChange={(e) => setFile(e.target.files[0])}
                        style={{
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          width: '100%',
                          height: '100%',
                          opacity: 0,
                          cursor: 'pointer',
                          zIndex: 10
                        }}
                      />
                    )}
                    
                    <AnimatePresence mode="wait">
                      {!file ? (
                        <motion.div
                          key="upload-prompt"
                          initial={{ opacity: 0, scale: 0.96 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.96 }}
                          transition={{ duration: 0.2 }}
                          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
                        >
                          <Upload size={32} style={{ color: '#555', marginBottom: '1rem' }} />
                          <p style={{ fontSize: '0.95rem', fontWeight: '500', fontFamily: 'var(--font-mono)' }}>
                            DRAG & DROP PDF OR CLICK TO SCAN
                          </p>
                          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem', fontFamily: 'var(--font-mono)' }}>
                            Support: PDF maximum 10MB
                          </p>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="file-uploaded-view"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ type: 'spring', damping: 25, stiffness: 350 }}
                          style={{
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '1.5rem',
                            position: 'relative',
                            zIndex: 2
                          }}
                        >
                          {/* Pulsing PDF document block */}
                          <div style={{
                            position: 'relative',
                            padding: '1.5rem 2.5rem',
                            border: '1px solid #333',
                            backgroundColor: '#08080a',
                            borderRadius: '4px',
                            display: 'inline-flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '0.8rem',
                            minWidth: '280px',
                            overflow: 'hidden'
                          }}>
                            {/* Scanning laser beam overlay */}
                            <div className="scan-laser" />

                            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <FileText size={48} className="pulse-slow" style={{ color: '#ffffff', opacity: 0.85 }} />
                              <div style={{
                                position: 'absolute',
                                width: '100%',
                                height: '100%',
                                border: '1px solid rgba(255, 255, 255, 0.1)',
                                borderRadius: '50%',
                                animation: 'ping 2s cubic-bezier(0, 0, 0.2, 1) infinite',
                                pointerEvents: 'none'
                              }} />
                            </div>
                            
                            <div style={{ width: '100%', textAlign: 'center', marginTop: '0.5rem' }}>
                              <p style={{
                                fontSize: '0.9rem',
                                fontWeight: '500',
                                fontFamily: 'var(--font-mono)',
                                color: '#ffffff',
                                whiteSpace: 'nowrap',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                maxWidth: '240px',
                                margin: '0 auto'
                              }}>
                                {file.name}
                              </p>
                              <p style={{
                                fontSize: '0.75rem',
                                color: 'var(--text-secondary)',
                                fontFamily: 'var(--font-mono)',
                                marginTop: '0.2rem'
                              }}>
                                {(file.size / (1024 * 1024)).toFixed(2)} MB • PDF FILE READY
                              </p>
                            </div>

                            <div style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '0.4rem',
                              color: '#fff',
                              fontSize: '0.75rem',
                              fontFamily: 'var(--font-mono)',
                              border: '1px solid #222',
                              padding: '0.3rem 0.8rem',
                              backgroundColor: '#0c0c0e',
                              borderRadius: '2px'
                            }}>
                              <span style={{
                                width: '6px',
                                height: '6px',
                                borderRadius: '50%',
                                backgroundColor: '#fff',
                                display: 'inline-block',
                                animation: 'pulse 1.5s infinite'
                              }} />
                              PDF_INGESTED_&_STANDBY
                            </div>
                          </div>

                          {/* Action Button: Clear/Change PDF */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFile(null);
                            }}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#666',
                              cursor: 'pointer',
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.4rem',
                              fontFamily: 'var(--font-mono)',
                              fontSize: '0.8rem',
                              padding: '0.2rem 0.5rem',
                              transition: 'color 0.2s',
                              borderBottom: '1px dotted transparent'
                            }}
                            onMouseEnter={(e) => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderBottomColor = '#fff'; }}
                            onMouseLeave={(e) => { e.currentTarget.style.color = '#666'; e.currentTarget.style.borderBottomColor = 'transparent'; }}
                          >
                            <Trash size={13} /> REMOVE_AND_REPLACE_FILE
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Job Description input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <label style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      TARGET CAREER ROLE / JOB DESCRIPTION (REQUIRED)
                    </label>
                    <textarea 
                      rows={5}
                      placeholder="Enter target career role or target job qualifications to align matching models..."
                      value={jdText}
                      onChange={(e) => setJdText(e.target.value)}
                      required
                    />
                  </div>

                  {/* Submit */}
                  <button 
                    type="submit" 
                    className="btn-primary" 
                    style={{ justifySelf: 'flex-start', padding: '1rem 2rem' }}
                  >
                    RUN ANALYSIS COUNCIL <Play size={14} />
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* LOADING PIPELINE ANIMATION */}
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100vw',
                height: '100vh',
                backgroundColor: 'var(--bg-primary)',
                zIndex: 9999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '2rem'
              }}
            >
              <div className="panel" style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1.5rem',
                padding: '3rem 2rem',
                width: '100%',
                maxWidth: '600px',
                border: '1px solid #222',
                backgroundColor: '#050507',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.8)'
              }}>
                <div style={{ width: '220px', height: '220px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <DotLottieReact
                    src="https://lottie.host/b9ec4e70-4adc-4975-9051-21231c869f51/27mPKNPptz.lottie"
                    loop
                    autoplay
                  />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', textTransform: 'uppercase', letterSpacing: '2px', color: '#ffffff', marginBottom: '0.4rem' }}>
                    COUNCIL_EVALUATION_ACTIVE
                  </h3>
                  <p style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    7 AGENTS ANALYZING YOUR CV AND MATCHING PATHS...
                  </p>
                </div>

                {/* Simulated Agent Execution Terminal */}
                <div 
                  ref={loadingTerminalRef}
                  style={{
                    width: '100%',
                    height: '150px',
                    backgroundColor: '#000000',
                    border: '1px solid #1c1c1e',
                    padding: '1rem',
                    overflowY: 'auto',
                    textAlign: 'left',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.4rem',
                    borderRadius: '2px'
                  }}
                >
                  {logs.map((log, index) => (
                    <div 
                      key={index}
                      style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.75rem',
                        color: index === logs.length - 1 ? '#ffffff' : '#555558',
                        lineHeight: '1.3',
                        transition: 'color 0.2s'
                      }}
                    >
                      <span style={{ color: index === logs.length - 1 ? '#ffffff' : '#333335', marginRight: '0.5rem' }}>&gt;</span>
                      {log}
                    </div>
                  ))}
                  {logs.length === 0 && (
                    <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: '#333' }}>
                      <span style={{ marginRight: '0.5rem' }}>&gt;</span>Awaiting pipeline initialization...
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}          {/* DUAL WORKSPACE DISPLAY */}
          {!isLoading && analysisResult && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="dashboard-grid"
            >
              {/* LEFT SIDE: Executive Score, Form Editor, and Agent Corrections */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem',
                height: '100%',
                overflowY: 'auto',
                border: '1px solid #1a1a1a',
                backgroundColor: '#030303',
                padding: '1.5rem'
              }}>
                {/* Score & Executive Summary Banner */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem' }}>
                    COUNCIL_ANALYSIS_REPORTS
                  </h3>
                  <button 
                    className="btn-secondary" 
                    onClick={() => {
                      setAnalysisResult(null);
                      setFile(null);
                      setResumeText('');
                    }}
                    style={{ padding: '0.3rem 0.8rem', fontSize: '0.75rem' }}
                  >
                    NEW SCAN
                  </button>
                </div>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  padding: '1.2rem',
                  border: '1px solid #222',
                  backgroundColor: '#060606'
                }}>
                  {/* Circular ATS Gauge */}
                  <div style={{ position: 'relative', width: '80px', height: '80px', flexShrink: 0 }}>
                    <svg width="80" height="80" viewBox="0 0 36 36">
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#111"
                        strokeWidth="3.5"
                      />
                      <path
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                        fill="none"
                        stroke="#ffffff"
                        strokeWidth="3.5"
                        strokeDasharray={`${analysisResult.ats_score}, 100`}
                        style={{ strokeLinecap: 'square', transition: 'stroke-dasharray 0.5s ease-in-out' }}
                      />
                    </svg>
                    <div style={{
                      position: 'absolute',
                      top: '50%',
                      left: '50%',
                      transform: 'translate(-50%, -50%)',
                      fontFamily: 'var(--font-mono)',
                      fontSize: '1.1rem',
                      fontWeight: 'bold'
                    }}>
                    {analysisResult.ats_score || 0}%
                    </div>
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '0.8rem', color: '#666', fontFamily: 'var(--font-mono)', fontWeight: 'bold' }}>ATS_MATCH_SCORE</div>
                    <p style={{ fontSize: '0.85rem', color: '#aaa', marginTop: '0.2rem', lineHeight: '1.3' }}>
                      Analyzed matching standards against the target job role keywords.
                    </p>
                  </div>
                </div>

                <div style={{
                  padding: '1rem',
                  border: '1px solid #151515',
                  backgroundColor: '#010101',
                  fontSize: '0.85rem',
                  lineHeight: '1.5',
                  color: '#aaa',
                  textAlign: 'left',
                  fontFamily: 'var(--font-sans)',
                  maxHeight: '180px',
                  overflowY: 'auto'
                }}>
                  {((analysisResult && analysisResult.summary) || '').split('\n\n').map((para, pidx) => (
                    <p key={pidx} style={{ marginBottom: '0.75rem' }}>{para}</p>
                  ))}
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid #1a1a1a' }} />

                {/* Section-by-Section Form Editor */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'left' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#666', fontFamily: 'var(--font-mono)' }}>
                    EDIT_DRAFT_FIELDS
                  </span>

                  {/* Name & Title */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)' }}>NAME</label>
                      <input type="text" value={resumeData.name} onChange={(e) => handleInputChange('name', e.target.value)} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)' }}>JOB_TITLE</label>
                      <input type="text" value={resumeData.title} onChange={(e) => handleInputChange('title', e.target.value)} />
                    </div>
                  </div>

                  {/* Contacts */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)' }}>EMAIL</label>
                      <input type="email" value={resumeData.contact_email} onChange={(e) => handleInputChange('contact_email', e.target.value)} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)' }}>PHONE</label>
                      <input type="text" value={resumeData.contact_phone} onChange={(e) => handleInputChange('contact_phone', e.target.value)} />
                    </div>
                  </div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)' }}>LINKEDIN</label>
                      <input type="text" value={resumeData.contact_linkedin} onChange={(e) => handleInputChange('contact_linkedin', e.target.value)} />
                    </div>
                    <div>
                      <label style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)' }}>GITHUB</label>
                      <input type="text" value={resumeData.contact_github} onChange={(e) => handleInputChange('contact_github', e.target.value)} />
                    </div>
                  </div>

                  {/* Professional Summary */}
                  <div>
                    <label style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)' }}>PROFESSIONAL_SUMMARY</label>
                    <textarea rows={4} value={resumeData.summary} onChange={(e) => handleInputChange('summary', e.target.value)} />
                  </div>

                  {/* Experience */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>WORK_EXPERIENCE</span>
                      <button 
                        className="btn-secondary" 
                        onClick={() => addArrayItem('experience')}
                        style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem' }}
                      >
                        <Plus size={12} /> ADD
                      </button>
                    </div>
                    {resumeData.experience.map((exp, idx) => (
                      <div key={idx} style={{ border: '1px solid #1a1a1a', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', backgroundColor: 'var(--bg-secondary)' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <button 
                            onClick={() => removeArrayItem('experience', idx)}
                            style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}
                          >
                            <Trash size={14} />
                          </button>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                          <input type="text" placeholder="Company" value={exp.company} onChange={(e) => handleArrayChange('experience', idx, 'company', e.target.value)} />
                          <input type="text" placeholder="Role" value={exp.role} onChange={(e) => handleArrayChange('experience', idx, 'role', e.target.value)} />
                        </div>
                        <input type="text" placeholder="Timeline / Dates" value={exp.dates} onChange={(e) => handleArrayChange('experience', idx, 'dates', e.target.value)} />
                        <textarea rows={4} placeholder="Achievements (one bullet per line)" value={exp.achievements} onChange={(e) => handleArrayChange('experience', idx, 'achievements', e.target.value)} />
                      </div>
                    ))}
                  </div>

                  {/* Skills */}
                  <div>
                    <label style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)' }}>SKILLS (COMMA SEPARATED)</label>
                    <input type="text" value={resumeData.skills} onChange={(e) => handleInputChange('skills', e.target.value)} />
                  </div>

                  {/* Education */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>EDUCATION</span>
                      <button 
                        className="btn-secondary" 
                        onClick={() => addArrayItem('education')}
                        style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem' }}
                      >
                        <Plus size={12} /> ADD
                      </button>
                    </div>
                    {resumeData.education.map((edu, idx) => (
                      <div key={idx} style={{ border: '1px solid #1a1a1a', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', backgroundColor: 'var(--bg-secondary)' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <button 
                            onClick={() => removeArrayItem('education', idx)}
                            style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}
                          >
                            <Trash size={14} />
                          </button>
                        </div>
                        <input type="text" placeholder="School Name" value={edu.school} onChange={(e) => handleArrayChange('education', idx, 'school', e.target.value)} />
                        <input type="text" placeholder="Degree / Major" value={edu.degree} onChange={(e) => handleArrayChange('education', idx, 'degree', e.target.value)} />
                        <input type="text" placeholder="Dates" value={edu.dates} onChange={(e) => handleArrayChange('education', idx, 'dates', e.target.value)} />
                      </div>
                    ))}
                  </div>

                  {/* Projects */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 'bold', fontFamily: 'var(--font-mono)' }}>PROJECTS</span>
                      <button 
                        className="btn-secondary" 
                        onClick={() => addArrayItem('projects')}
                        style={{ padding: '0.2rem 0.6rem', fontSize: '0.75rem' }}
                      >
                        <Plus size={12} /> ADD
                      </button>
                    </div>
                    {resumeData.projects.map((proj, idx) => (
                      <div key={idx} style={{ border: '1px solid #1a1a1a', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem', backgroundColor: 'var(--bg-secondary)' }}>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <button 
                            onClick={() => removeArrayItem('projects', idx)}
                            style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer' }}
                          >
                            <Trash size={14} />
                          </button>
                        </div>
                        <input type="text" placeholder="Project Name" value={proj.name} onChange={(e) => handleArrayChange('projects', idx, 'name', e.target.value)} />
                        <input type="text" placeholder="Technologies (e.g. React, Node)" value={proj.technologies} onChange={(e) => handleArrayChange('projects', idx, 'technologies', e.target.value)} />
                        <textarea rows={3} placeholder="Project Description" value={proj.description} onChange={(e) => handleArrayChange('projects', idx, 'description', e.target.value)} />
                      </div>
                    ))}
                  </div>
                </div>

                <hr style={{ border: 'none', borderTop: '1px solid #1a1a1a' }} />

                {/* Suggestions List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
                  <span style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#666', fontFamily: 'var(--font-mono)' }}>
                    ACTIONABLE_AGENT_CORRECTIONS ({analysisResult.findings ? analysisResult.findings.length : 0})
                  </span>

                  {analysisResult.findings && analysisResult.findings.length > 0 ? (
                    analysisResult.findings.map((f, idx) => (
                      <div key={idx} style={{
                        border: '1px solid #1a1a1a',
                        padding: '1rem',
                        backgroundColor: 'var(--bg-secondary)',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '0.6rem'
                      }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '0.75rem',
                            color: '#fff',
                            border: '1px solid #333',
                            padding: '0.1rem 0.5rem',
                            textTransform: 'uppercase'
                          }}>
                            {f.agent}
                          </span>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem' }}>
                            {getSeverityIcon(f.severity)} {f.severity.toUpperCase()}
                          </span>
                        </div>

                        <div style={{ fontSize: '0.85rem', color: '#fff', fontWeight: '500' }}>
                          {f.message}
                        </div>

                        {f.original_text && f.original_text !== "None" && f.original_text !== "" && (
                          <div style={{ fontSize: '0.8rem', color: '#666', borderLeft: '2px solid #333', paddingLeft: '0.5rem', fontStyle: 'italic' }}>
                            &ldquo;{f.original_text}&rdquo;
                          </div>
                        )}

                        {f.suggested_replacement && f.suggested_replacement !== "None" && f.suggested_replacement !== "" && (
                          <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.5rem',
                            marginTop: '0.2rem'
                          }}>
                            <div style={{ fontSize: '0.7rem', color: '#44ff44', fontFamily: 'var(--font-mono)' }}>PROPOSED_FIX:</div>
                            <div style={{
                              fontSize: '0.8rem',
                              backgroundColor: '#090909',
                              border: '1px solid #1c1c1e',
                              padding: '0.5rem',
                              color: '#ddd',
                              whiteSpace: 'pre-line'
                            }}>
                              {f.suggested_replacement}
                            </div>
                            <button 
                              className="btn-primary" 
                              onClick={() => applySuggestion(f.section, f.original_text, f.suggested_replacement)}
                              style={{
                                alignSelf: 'flex-start',
                                padding: '0.3rem 0.8rem',
                                fontSize: '0.75rem',
                                marginTop: '0.2rem'
                              }}
                            >
                              <Check size={12} /> APPLY AUTO-FIX
                            </button>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div style={{
                      padding: '2rem',
                      border: '1px dashed #222',
                      textAlign: 'center',
                      color: 'var(--text-secondary)',
                      fontSize: '0.85rem'
                    }}>
                      <CheckCircle2 size={24} style={{ color: '#44ff44', marginBottom: '0.5rem' }} />
                      All corrections applied! Your resume is fully ATS and mistakes optimized.
                    </div>
                  )}
                </div>
              </div>

              {/* RIGHT SIDE: Layout Switcher, Export PDF, and Live A4 Resume Preview */}
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                border: '1px solid #1a1a1a',
                backgroundColor: '#030303',
                padding: '1.5rem',
                height: '100%',
                overflowY: 'auto'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                  {/* Layout template switcher console */}
                  <div className="layout-switcher" style={{ marginBottom: 0 }}>
                    <button 
                      className={`layout-switcher-btn ${currentTemplate === 'minimalist' ? 'active' : ''}`}
                      onClick={() => setCurrentTemplate('minimalist')}
                    >
                      01_MINIMALIST
                    </button>
                    <button 
                      className={`layout-switcher-btn ${currentTemplate === 'traditional' ? 'active' : ''}`}
                      onClick={() => setCurrentTemplate('traditional')}
                    >
                      02_TRADITIONAL
                    </button>
                    <button 
                      className={`layout-switcher-btn ${currentTemplate === 'sidebar' ? 'active' : ''}`}
                      onClick={() => setCurrentTemplate('sidebar')}
                    >
                      03_SIDEBAR_COLUMNS
                    </button>
                  </div>

                  <button className="btn-primary" onClick={handlePrint} style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}>
                    <Printer size={14} /> EXPORT TO PDF
                  </button>
                </div>
                
                {/* Printable A4 Styled Frame */}
                <div className="a4-preview-container">
                  <div 
                    id="resume-printable-area" 
                    className={`a4-page layout-${currentTemplate} ${showScanAnimation ? 'scanner-container' : ''}`}
                  >
                    {showScanAnimation && <div className="scan-beam" />}
                    
                    <motion.div
                      key={JSON.stringify(resumeData) + currentTemplate}
                      variants={previewContainerVariants}
                      initial="hidden"
                      animate="show"
                      style={{ height: '100%', display: 'flex', flexDirection: 'column' }}
                    >
                      {currentTemplate === 'sidebar' ? (
                        <div className="a4-sidebar-layout">
                          {/* Left sidebar column */}
                          <div className="a4-sidebar-left">
                            <motion.div variants={previewItemVariants} className="a4-section">
                              <div className="a4-section-title">Contact</div>
                              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '9pt', color: '#444444', wordBreak: 'break-all' }}>
                                {resumeData.name && <div style={{ fontWeight: 'bold', fontSize: '11pt', color: '#111', marginBottom: '4px' }}>{renderHighlightableText(resumeData.name, 'contact_info')}</div>}
                                {resumeData.contact_email && <div>{renderHighlightableText(resumeData.contact_email, 'contact_info')}</div>}
                                {resumeData.contact_phone && <div>{renderHighlightableText(resumeData.contact_phone, 'contact_info')}</div>}
                                {resumeData.contact_linkedin && <div>{renderHighlightableText(resumeData.contact_linkedin, 'contact_info')}</div>}
                                {resumeData.contact_github && <div>{renderHighlightableText(resumeData.contact_github, 'contact_info')}</div>}
                              </div>
                            </motion.div>

                            {resumeData.skills && (
                              <motion.div variants={previewItemVariants} className="a4-section">
                                <div className="a4-section-title">Skills</div>
                                <div className="a4-skills-list" style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
                                  {resumeData.skills.split(',').map((skill, idx) => (
                                    <span key={idx} style={{
                                      backgroundColor: '#f4f4f5',
                                      padding: '2px 6px',
                                      borderRadius: '3px',
                                      fontSize: '8.5pt',
                                      color: '#27272a'
                                    }}>
                                      {renderHighlightableText(skill.trim(), 'skills')}
                                    </span>
                                  ))}
                                </div>
                              </motion.div>
                            )}

                            {resumeData.education && resumeData.education.length > 0 && (
                              <motion.div variants={previewItemVariants} className="a4-section">
                                <div className="a4-section-title">Education</div>
                                {resumeData.education.map((edu, idx) => (
                                  <div key={idx} style={{ marginBottom: '8px' }}>
                                    <div style={{ fontWeight: 'bold', fontSize: '9.5pt' }}>{renderHighlightableText(edu.school, 'education')}</div>
                                    <div style={{ fontSize: '8.5pt', color: '#555555' }}>{renderHighlightableText(edu.degree, 'education')}</div>
                                    <div style={{ fontSize: '8.5pt', color: '#777777' }}>{edu.dates}</div>
                                  </div>
                                ))}
                              </motion.div>
                            )}
                            
                            {resumeData.languages && (
                              <motion.div variants={previewItemVariants} className="a4-section">
                                <div className="a4-section-title">Languages</div>
                                <div style={{ fontSize: '9pt', color: '#444444' }}>{renderHighlightableText(resumeData.languages, 'languages')}</div>
                              </motion.div>
                            )}
                          </div>

                          {/* Right main column */}
                          <div className="a4-sidebar-right">
                            {resumeData.title && (
                              <motion.div variants={previewItemVariants} style={{ marginBottom: '10px' }}>
                                <div className="a4-title" style={{ fontSize: '12pt', fontWeight: 'bold', color: '#222' }}>
                                  {renderHighlightableText(resumeData.title, 'contact_info')}
                                </div>
                              </motion.div>
                            )}

                            {resumeData.summary && (
                              <motion.div variants={previewItemVariants} className="a4-section">
                                <div className="a4-section-title">Professional Summary</div>
                                <p className="a4-summary" style={{ fontSize: '9.5pt' }}>{renderHighlightableText(resumeData.summary, 'summary')}</p>
                              </motion.div>
                            )}

                            {resumeData.experience && resumeData.experience.length > 0 && (
                              <motion.div variants={previewItemVariants} className="a4-section">
                                <div className="a4-section-title">Experience</div>
                                {resumeData.experience.map((exp, idx) => (
                                  <div key={idx} className="a4-job" style={{ marginBottom: '8px' }}>
                                    <div className="a4-job-header" style={{ fontSize: '10pt' }}>
                                      <span>{renderHighlightableText(exp.role, 'experience')}</span>
                                      <span style={{ fontWeight: 'normal', fontSize: '8.5pt' }}>{exp.dates}</span>
                                    </div>
                                    <div className="a4-job-sub" style={{ fontSize: '9pt' }}>
                                      <span>{renderHighlightableText(exp.company, 'experience')}</span>
                                    </div>
                                    <ul className="a4-job-bullets" style={{ fontSize: '9pt', paddingLeft: '12px' }}>
                                      {(exp.achievements || '').split('\n').map((bullet, bidx) => {
                                        const cleanedBullet = bullet.replace(/^[-\*\s\u2022]+/, '');
                                        return bullet.trim() && (
                                          <li key={bidx}>
                                            {renderHighlightableText(cleanedBullet, 'experience')}
                                          </li>
                                        );
                                      })}
                                    </ul>
                                  </div>
                                ))}
                              </motion.div>
                            )}

                            {resumeData.projects && resumeData.projects.length > 0 && (
                              <motion.div variants={previewItemVariants} className="a4-section">
                                <div className="a4-section-title">Projects</div>
                                {resumeData.projects.map((proj, idx) => (
                                  <div key={idx} className="a4-project" style={{ marginBottom: '8px' }}>
                                    <div className="a4-job-header" style={{ fontSize: '10pt' }}>
                                      <span>{renderHighlightableText(proj.name, 'projects')}</span>
                                      {proj.technologies && <span style={{ fontWeight: 'normal', fontSize: '8pt', fontStyle: 'italic' }}>({proj.technologies})</span>}
                                    </div>
                                    <p style={{ fontSize: '9pt', color: '#333333', marginTop: '2px' }}>{renderHighlightableText(proj.description, 'projects')}</p>
                                  </div>
                                ))}
                              </motion.div>
                            )}
                          </div>
                        </div>
                      ) : (
                        // Minimalist & Traditional top-down layout
                        <>
                          <motion.div variants={previewItemVariants} className="a4-header">
                            <div className="a4-name">{renderHighlightableText(resumeData.name, 'contact_info')}</div>
                            <div className="a4-title">{renderHighlightableText(resumeData.title, 'contact_info')}</div>
                            <div className="a4-contact-grid">
                              {resumeData.contact_email && <span>{renderHighlightableText(resumeData.contact_email, 'contact_info')}</span>}
                              {resumeData.contact_phone && <span>&bull; {renderHighlightableText(resumeData.contact_phone, 'contact_info')}</span>}
                              {resumeData.contact_linkedin && <span>&bull; {renderHighlightableText(resumeData.contact_linkedin, 'contact_info')}</span>}
                              {resumeData.contact_github && <span>&bull; {renderHighlightableText(resumeData.contact_github, 'contact_info')}</span>}
                            </div>
                          </motion.div>

                          {resumeData.summary && (
                            <motion.div variants={previewItemVariants} className="a4-section">
                              <div className="a4-section-title">Professional Summary</div>
                              <p className="a4-summary">{renderHighlightableText(resumeData.summary, 'summary')}</p>
                            </motion.div>
                          )}

                          {resumeData.experience && resumeData.experience.length > 0 && (
                            <motion.div variants={previewItemVariants} className="a4-section">
                              <div className="a4-section-title">Experience</div>
                              {resumeData.experience.map((exp, idx) => (
                                <div key={idx} className="a4-job">
                                  <div className="a4-job-header">
                                    <span>{renderHighlightableText(exp.role, 'experience')}</span>
                                    <span>{exp.dates}</span>
                                  </div>
                                  <div className="a4-job-sub">
                                    <span>{renderHighlightableText(exp.company, 'experience')}</span>
                                  </div>
                                  <ul className="a4-job-bullets">
                                    {(exp.achievements || '').split('\n').map((bullet, bidx) => {
                                      const cleanedBullet = bullet.replace(/^[-\*\s\u2022]+/, '');
                                      return bullet.trim() && (
                                        <li key={bidx}>
                                          {renderHighlightableText(cleanedBullet, 'experience')}
                                        </li>
                                      );
                                    })}
                                  </ul>
                                </div>
                              ))}
                            </motion.div>
                          )}

                          {resumeData.skills && (
                            <motion.div variants={previewItemVariants} className="a4-section">
                              <div className="a4-section-title">Skills</div>
                              <div className="a4-skills-list">{renderHighlightableText(resumeData.skills, 'skills')}</div>
                            </motion.div>
                          )}

                          {resumeData.projects && resumeData.projects.length > 0 && (
                            <motion.div variants={previewItemVariants} className="a4-section">
                              <div className="a4-section-title">Projects</div>
                              {resumeData.projects.map((proj, idx) => (
                                <div key={idx} className="a4-project">
                                  <div className="a4-job-header">
                                    <span>{renderHighlightableText(proj.name, 'projects')}</span>
                                    {proj.technologies && <span style={{ fontWeight: 'normal', fontSize: '9pt', fontStyle: 'italic' }}>({proj.technologies})</span>}
                                  </div>
                                  <p style={{ fontSize: '9.5pt', color: '#333333', marginTop: '2px' }}>{renderHighlightableText(proj.description, 'projects')}</p>
                                </div>
                              ))}
                            </motion.div>
                          )}

                          {resumeData.education && resumeData.education.length > 0 && (
                            <motion.div variants={previewItemVariants} className="a4-section">
                              <div className="a4-section-title">Education</div>
                              {resumeData.education.map((edu, idx) => (
                                <div key={idx} style={{ marginBottom: '8px' }}>
                                  <div className="a4-job-header">
                                    <span>{renderHighlightableText(edu.school, 'education')}</span>
                                    <span>{edu.dates}</span>
                                  </div>
                                  <div style={{ fontSize: '9.5pt', color: '#555555', fontStyle: 'italic' }}>{renderHighlightableText(edu.degree, 'education')}</div>
                                </div>
                              ))}
                            </motion.div>
                          )}
                        </>
                      )}
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* GEMINI KEY CONFIG MODAL */}
      <AnimatePresence>
        {showKeyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0,0,0,0.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 200,
              padding: '1rem'
            }}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="panel"
              style={{
                maxWidth: '500px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem' }}>CONNECT_API_CREDENTIALS</h4>
                <button 
                  onClick={() => setShowKeyModal(false)}
                  style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: '1.2rem' }}
                >
                  &times;
                </button>
              </div>

              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                Paste your Gemini API Key below. This key is stored securely in your browser's local sandbox memory (`localStorage`) and sent directly to the local python runtime. 
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <label style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)' }}>GEMINI_API_KEY</label>
                <input 
                  type="password" 
                  placeholder="AIzaSy..." 
                  value={apiKey} 
                  onChange={(e) => setApiKey(e.target.value)} 
                />
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <button 
                  className="btn-primary" 
                  onClick={() => saveApiKey(apiKey)}
                  style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}
                >
                  SAVE KEY
                </button>
                <button 
                  className="btn-secondary" 
                  onClick={() => {
                    setApiKey('');
                    localStorage.removeItem('GEMINI_API_KEY');
                    setShowKeyModal(false);
                  }}
                  style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}
                >
                  USE DEMO MODE
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* INLINE HIGH-PRIORITY CORRECTION MODAL */}
      <AnimatePresence>
        {activeHighlight && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: 'fixed',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(0,0,0,0.85)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 300,
              padding: '1rem'
            }}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="panel"
              style={{
                maxWidth: '600px',
                width: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
                textAlign: 'left'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '1rem', color: '#ff4444', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <AlertTriangle size={16} /> SUGGESTED_CORRECTION
                </h4>
                <button 
                  onClick={() => setActiveHighlight(null)}
                  style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: '1.2rem' }}
                >
                  &times;
                </button>
              </div>

              {/* Finding Description */}
              <div style={{ backgroundColor: '#070708', border: '1px solid #1c1c1f', padding: '1rem' }}>
                <div style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)', marginBottom: '0.25rem' }}>AGENT_CRITIQUE:</div>
                <div style={{ fontSize: '0.85rem', color: '#eee', lineHeight: '1.4' }}>{activeHighlight.message}</div>
              </div>

              {/* Original Text */}
              <div>
                <div style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)', marginBottom: '0.25rem' }}>ORIGINAL_TEXT:</div>
                <div style={{ fontSize: '0.85rem', color: '#888', fontStyle: 'italic', borderLeft: '2px solid #555', paddingLeft: '0.5rem' }}>
                  &ldquo;{activeHighlight.originalText}&rdquo;
                </div>
              </div>

              {/* Direct Input Editor */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '0.75rem', color: '#666', fontFamily: 'var(--font-mono)' }}>MANUAL_EDIT_FIELD</label>
                  {activeHighlight.suggestedReplacement && activeHighlight.suggestedReplacement !== "None" && activeHighlight.suggestedReplacement !== "" && (
                    <button 
                      onClick={() => setActiveHighlight(prev => ({ ...prev, customText: activeHighlight.suggestedReplacement }))}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#44ff44',
                        cursor: 'pointer',
                        fontSize: '0.7rem',
                        fontFamily: 'var(--font-mono)',
                        textDecoration: 'underline'
                      }}
                    >
                      [LOAD_PROPOSED_FIX]
                    </button>
                  )}
                </div>
                <textarea 
                  rows={4} 
                  value={activeHighlight.customText} 
                  onChange={(e) => setActiveHighlight(prev => ({ ...prev, customText: e.target.value }))}
                />
              </div>

              {/* proposed fix block if available */}
              {activeHighlight.suggestedReplacement && activeHighlight.suggestedReplacement !== "None" && activeHighlight.suggestedReplacement !== "" && (
                <div style={{ fontSize: '0.8rem', backgroundColor: '#09090c', border: '1px solid #1c1c20', padding: '0.8rem' }}>
                  <div style={{ fontSize: '0.7rem', color: '#44ff44', fontFamily: 'var(--font-mono)', marginBottom: '0.2rem' }}>PROPOSED_FIX_TEXT:</div>
                  <div style={{ fontSize: '0.8rem', color: '#ddd', whiteSpace: 'pre-line' }}>{activeHighlight.suggestedReplacement}</div>
                </div>
              )}

              {/* Action buttons */}
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                <button 
                  className="btn-primary" 
                  onClick={() => {
                    applySuggestion(activeHighlight.section, activeHighlight.originalText, activeHighlight.customText);
                    setActiveHighlight(null);
                  }}
                  style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}
                >
                  SAVE CHANGES
                </button>
                {activeHighlight.suggestedReplacement && activeHighlight.suggestedReplacement !== "None" && activeHighlight.suggestedReplacement !== "" && (
                  <button 
                    className="btn-secondary" 
                    onClick={() => {
                      applySuggestion(activeHighlight.section, activeHighlight.originalText, activeHighlight.suggestedReplacement);
                      setActiveHighlight(null);
                    }}
                    style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem', borderColor: '#44ff44', color: '#44ff44' }}
                  >
                    APPLY PROPOSED FIX
                  </button>
                )}
                <button 
                  className="btn-secondary" 
                  onClick={() => setActiveHighlight(null)}
                  style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem', marginLeft: 'auto' }}
                >
                  CANCEL
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
