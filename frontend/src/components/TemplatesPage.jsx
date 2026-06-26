import React from 'react';
import { ArrowLeft, Sparkles } from 'lucide-react';

const SAMPLE_RESUME_DATA = {
  name: 'Alex Morgan',
  title: 'Lead Software Engineer',
  contact_email: 'alex.morgan@email.com',
  contact_phone: '+1 (555) 019-2834',
  contact_linkedin: 'linkedin.com/in/alexmorgan',
  contact_github: 'github.com/alexmorgan',
  summary: 'Innovative and detail-oriented Software Engineer with over 6 years of experience designing, building, and deploying scalable web applications. Proven track record of refining codebases, optimizing database queries, and leading cross-functional developer sprints. Passionate about leveraging cutting-edge architectures to build secure, private, and high-performance digital tools.',
  experience: [
    {
      company: 'Google DeepMind',
      role: 'Senior AI Engineer',
      dates: '2024 - Present',
      achievements: '• Engineered high-throughput distributed pipeline handlers processing over 5TB of training assets daily.\n• Optimized token ingestion bottlenecks, leading to a 34% decrease in latency.\n• Led team of 6 engineers in implementing safe sandboxed execution protocols.'
    },
    {
      company: 'Vercel',
      role: 'Frontend Architect',
      dates: '2021 - 2024',
      achievements: '• Authored serverless compilation algorithms improving builds caching by 42%.\n• Re-architected core dynamic rendering components using React Server Components.\n• Reduced client-side JavaScript execution payloads by 22%.'
    }
  ],
  education: [
    {
      school: 'Stanford University',
      degree: 'M.S. in Computer Science',
      dates: '2019 - 2021'
    },
    {
      school: 'MIT',
      degree: 'B.S. in Software Engineering',
      dates: '2015 - 2019'
    }
  ],
  skills: 'React, Node.js, Next.js, Python, TypeScript, Docker, Kubernetes, AWS, GraphQL, REST APIs, Git',
  languages: 'English (Native), Spanish (Conversational), Mandarin (Elementary)',
  projects: [
    {
      name: 'Agentic CV Optimizer',
      technologies: 'Python, FastAPI, React, Gemini AI',
      description: 'A private sandbox platform coordinating 7 specialized AI agents to analyze resumes, detect structural syntax defects, and automatically suggest optimized ATS-friendly rewrites.'
    },
    {
      name: 'Distributed Cache Router',
      technologies: 'Rust, WebAssembly, Redis',
      description: 'Designed a zero-dependency local cache orchestrator handling up to 1.2M operations per second with less than 2ms average lookup time.'
    }
  ]
};

export default function TemplatesPage({ setView, onSelectTemplate, currentResumeData }) {
  const hasUserResume = currentResumeData && (currentResumeData.name || currentResumeData.summary || currentResumeData.skills);
  const data = hasUserResume ? currentResumeData : SAMPLE_RESUME_DATA;

  const displayName = (data.name || 'Alex Morgan').toUpperCase();
  const displayTitle = (data.title || 'Lead Software Engineer').toUpperCase();
  const displayEmail = (data.contact_email || 'alex.morgan@email.com').toUpperCase();
  
  // Clean summary preview
  const displaySummary = data.summary 
    ? (data.summary.length > 100 ? data.summary.slice(0, 100) + '...' : data.summary)
    : 'Innovative and detail-oriented Software Engineer with over 6 years of experience...';

  // Job experience preview
  const firstJob = data.experience && data.experience.length > 0 
    ? data.experience[0] 
    : { company: 'Google DeepMind', role: 'Senior AI Engineer', dates: '2024 - Present', achievements: '• Engineered high-throughput distributed pipeline handlers...' };
  const displayJobHeader = `${firstJob.company} — ${firstJob.role}`;
  const displayJobBullet = (firstJob.achievements || '').split('\n').find(b => b.trim()) || '• Engineered high-throughput distributed pipeline handlers...';

  // Skills preview
  const displaySkills = data.skills 
    ? (data.skills.length > 50 ? data.skills.slice(0, 50) + '...' : data.skills)
    : 'React, Node.js, Next.js, Python, TypeScript, Docker, AWS, Git';

  // Languages preview
  const displayLanguages = data.languages || 'English (Native), Spanish';

  const handleChoose = (templateStyle) => {
    onSelectTemplate(templateStyle, data);
  };

  return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: 'var(--bg-primary)',
      color: '#ffffff',
      paddingTop: '90px',
      paddingBottom: '4rem'
    }}>
      <div className="templates-container">
        
        {/* Navigation & Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #111111',
          paddingBottom: '1.5rem',
          marginBottom: '2.5rem',
          textAlign: 'left'
        }}>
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
          
          <h2 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', fontWeight: 'bold' }}>
            TEMPLATE_GALLERY_CONSOLE
          </h2>
        </div>

        {/* Hero title */}
        <div style={{ textAlign: 'center', margin: '2rem 0' }}>
          <h1 style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '2.2rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            marginBottom: '0.5rem'
          }}>
            CHOOSE_RESUME_TEMPLATE
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto' }}>
            Select a core design template below to initialize your layout environment. You can fully customize and swap templates at any point during editing.
          </p>
        </div>

        {/* Templates Grid */}
        <div className="templates-grid">
          
          {/* Card 1: Minimalist */}
          <div className="template-card" onClick={() => handleChoose('minimalist')}>
            <div>
              {/* Miniature Layout Mockup */}
              <div className="template-card-preview-mini">
                <div style={{ fontWeight: 'bold', fontSize: '7pt', letterSpacing: '-0.3px', borderBottom: '1px solid #000', paddingBottom: '2px', marginBottom: '4px' }}>
                  {displayName}
                </div>
                <div style={{ color: '#555', fontSize: '4.5pt', marginBottom: '5px' }}>{displayTitle} • {displayEmail}</div>
                
                <div className="mini-sec-title">Summary</div>
                <div style={{ color: '#666', fontSize: '3.8pt', marginBottom: '5px' }}>{displaySummary}</div>
                
                <div className="mini-sec-title">Work Experience</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                  <span>{displayJobHeader}</span>
                  <span>{firstJob.dates}</span>
                </div>
                <div style={{ color: '#666', marginLeft: '4px', fontSize: '3.5pt' }}>{displayJobBullet}</div>
                
                <div className="mini-sec-title">Skills</div>
                <div style={{ color: '#333' }}>{displaySkills}</div>
                
                <div className="mini-sec-title">Languages</div>
                <div style={{ color: '#333' }}>{displayLanguages}</div>
              </div>
              
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                01_MINIMALIST
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4', marginBottom: '1.5rem' }}>
                A highly clean, modern sans-serif top-down style. Perfect for technical roles, engineering, and product managers.
              </p>
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              CHOOSE & EDIT <Sparkles size={14} />
            </button>
          </div>

          {/* Card 2: Traditional */}
          <div className="template-card" onClick={() => handleChoose('traditional')}>
            <div>
              {/* Miniature Layout Mockup */}
              <div className="template-card-preview-mini" style={{ fontFamily: 'Georgia, serif' }}>
                <div style={{ textAlign: 'center', fontSize: '8pt', borderBottom: '0.5px solid #111', paddingBottom: '3px', marginBottom: '5px' }}>
                  {data.name || 'Alex Morgan'}
                  <div style={{ fontSize: '4.5pt', fontStyle: 'italic', color: '#444' }}>{data.title || 'Lead Software Engineer'}</div>
                  <div style={{ fontSize: '4pt', fontWeight: 'normal', color: '#555', marginTop: '1px' }}>{data.contact_email || 'alex.morgan@email.com'} • {data.contact_phone || '+1 (555) 019-2834'}</div>
                </div>
                
                <div className="mini-sec-title" style={{ textAlign: 'center', borderBottom: '0.5px solid #222' }}>Professional Summary</div>
                <div style={{ color: '#444', fontSize: '3.8pt', marginBottom: '4px', textAlign: 'justify' }}>{displaySummary}</div>
                
                <div className="mini-sec-title" style={{ textAlign: 'center', borderBottom: '0.5px solid #222' }}>Experience</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                  <span>{displayJobHeader}</span>
                  <span>{firstJob.dates}</span>
                </div>
                <div style={{ color: '#444', marginLeft: '4px', fontSize: '3.5pt' }}>{displayJobBullet}</div>
                
                <div className="mini-sec-title" style={{ textAlign: 'center', borderBottom: '0.5px solid #222' }}>Skills & Languages</div>
                <div style={{ color: '#333', textAlign: 'center' }}>{displaySkills} • {displayLanguages}</div>
              </div>
              
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                02_TRADITIONAL
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4', marginBottom: '1.5rem' }}>
                Timeless Georgia serif typography with centered headers and lines. Great for academics, legal, or classic corporate structures.
              </p>
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              CHOOSE & EDIT <Sparkles size={14} />
            </button>
          </div>

          {/* Card 3: Sidebar Grid */}
          <div className="template-card" onClick={() => handleChoose('sidebar')}>
            <div>
              {/* Miniature Layout Mockup */}
              <div className="template-card-preview-mini">
                <div style={{ borderBottom: '0.5px solid #eee', paddingBottom: '3px', marginBottom: '4px' }}>
                  <div style={{ fontWeight: 'bold', fontSize: '7pt' }}>{displayName}</div>
                  <div style={{ fontSize: '4.5pt', color: '#666' }}>{displayTitle}</div>
                </div>
                
                <div className="mini-grid-cols">
                  <div className="mini-grid-col-left">
                    <div style={{ fontWeight: 'bold', fontSize: '4pt', textTransform: 'uppercase', marginBottom: '2px' }}>Contact</div>
                    <div style={{ color: '#777', fontSize: '3pt' }}>
                      {data.contact_email || 'alex@email.com'}<br />
                      {data.contact_phone || '+1 (555) 019'}
                    </div>
                    
                    <div style={{ fontWeight: 'bold', fontSize: '4pt', textTransform: 'uppercase', marginTop: '4px', marginBottom: '2px' }}>Skills</div>
                    {(data.skills || 'React, Python, Git').split(',').slice(0, 4).map((s, si) => (
                      <span key={si} className="mini-circle-badge">{s.trim()}</span>
                    ))}
                    
                    <div style={{ fontWeight: 'bold', fontSize: '4pt', textTransform: 'uppercase', marginTop: '4px', marginBottom: '2px' }}>Languages</div>
                    <div style={{ color: '#777', fontSize: '3.5pt' }}>{displayLanguages}</div>
                  </div>
                  
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '4.5pt', textTransform: 'uppercase', borderBottom: '0.3px solid #ccc', marginBottom: '2px' }}>Summary</div>
                    <div style={{ fontSize: '3.5pt', color: '#555', marginBottom: '4px' }}>{displaySummary}</div>
                    
                    <div style={{ fontWeight: 'bold', fontSize: '4.5pt', textTransform: 'uppercase', borderBottom: '0.3px solid #ccc', marginBottom: '2px' }}>Experience</div>
                    <div style={{ fontWeight: 'bold', fontSize: '3.8pt' }}>{firstJob.company}</div>
                    <div style={{ fontSize: '3.5pt', color: '#666' }}>{displayJobBullet}</div>
                  </div>
                </div>
              </div>
              
              <h3 style={{ fontFamily: 'var(--font-mono)', fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                03_SIDEBAR_COLUMNS
              </h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', lineHeight: '1.4', marginBottom: '1.5rem' }}>
                A modern two-column layouts structure highlighting quick-read metadata (contacts, skills, languages) in a structured side panel.
              </p>
            </div>
            <button className="btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              CHOOSE & EDIT <Sparkles size={14} />
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}
