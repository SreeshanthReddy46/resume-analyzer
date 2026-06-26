import React, { useState } from 'react';
import BubbleMenu from './components/BubbleMenu';
import Home from './components/Home';
import About from './components/About';
import Agents from './components/Agents';
import Footer from './components/Footer';
import Workspace from './components/Workspace';
import CurvedLoop from './components/CurvedLoop';
import MagicBento from './components/MagicBento';
import RotatingText from './components/RotatingText';
import ScrollStack, { ScrollStackItem } from './components/ScrollStack';
import Reviews from './components/Reviews';
import TemplatesPage from './components/TemplatesPage';

export default function App() {
  const [view, setView] = useState('landing'); // 'landing', 'templates', or 'workspace'
  const [currentTemplate, setCurrentTemplate] = useState('minimalist');
  
  // Workspace states lifted to App
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [jdText, setJdText] = useState('');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [resumeData, setResumeData] = useState({
    name: '',
    title: '',
    contact_email: '',
    contact_phone: '',
    contact_linkedin: '',
    contact_github: '',
    summary: '',
    experience: [],
    education: [],
    skills: '',
    projects: []
  });

  const handleSelectTemplate = (template, data) => {
    setCurrentTemplate(template);
    const hasUserData = resumeData.name || resumeData.summary || resumeData.skills;
    if (!hasUserData && data) {
      setResumeData(data);
    }
    setView('workspace');
  };

  return (
    <div style={{
      backgroundColor: 'var(--bg-primary)',
      color: '#ffffff',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Universal Top Nav */}
      <BubbleMenu currentView={view} setView={setView} useFixedPosition={true} />

      {/* Main Content Router */}
      {view === 'landing' && (
        <>
          <Home setView={setView} />
          <CurvedLoop 
            marqueeText="COUNCIL.AI ✦ MULTI-AGENT RESUME COUNCIL ✦ SECURE PYTHON RUNTIME ✦ 100% PRIVATE ✦"
            speed={1.5}
            curveAmount={120}
            direction="left"
            interactive={true}
          />
          <About />
          <section className="rotating-slogans-section">
            <div className="container">
              <div className="slogans-wrapper">
                <span className="slogans-label">ACTIVE COMPILER</span>
                <RotatingText
                  texts={[
                    "OPTIMIZE ATS PHRASES",
                    "REMOVE SYNTAX ERRORS",
                    "QUANTIFY CONTRIBUTIONS",
                    "PATCH REWRITES IN DRAFT"
                  ]}
                  mainClassName="slogans-rotating-text"
                  staggerFrom="last"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-120%", opacity: 0 }}
                  staggerDuration={0.025}
                  splitLevelClassName="slogans-split-level"
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                  rotationInterval={2500}
                />
              </div>
            </div>
          </section>

          {/* Scroll Stack Pipeline Section */}
          <section className="scroll-stack-section" style={{ padding: '6rem 0', backgroundColor: 'var(--bg-primary)', borderTop: '1px solid var(--border-color)' }}>
            <div className="container" style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '2rem',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '1px',
                marginBottom: '1rem'
              }}>
                PIPELINE ANALYSIS PHASES
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', maxWidth: '600px', margin: '0 auto' }}>
                Scroll down to see the sequential compilation and audit stages performed on your document.
              </p>
            </div>
            <ScrollStack
              useWindowScroll={true}
              itemDistance={80}
              itemScale={0.02}
              itemStackDistance={20}
              stackPosition="25%"
              scaleEndPosition="10%"
              baseScale={0.9}
              rotationAmount={1}
              blurAmount={1}
            >
              <ScrollStackItem>
                <h2><span style={{ color: '#666', marginRight: '0.5rem' }}>01 /</span> KEYWORD EXTRACTION</h2>
                <p>The ATS Optimizer reads the Job Description text and highlights absolute gaps, matching key industry vocabularies, technology frameworks, and tools directly against your current resume structure.</p>
              </ScrollStackItem>
              <ScrollStackItem>
                <h2><span style={{ color: '#666', marginRight: '0.5rem' }}>02 /</span> GRAMMAR & SYNTAX AUDIT</h2>
                <p>The Mistakes Finder agent runs an advanced spell-checker and syntax validator across your experiences, highlighting tenses mismatching, passive voice usage, and general spelling mistakes.</p>
              </ScrollStackItem>
              <ScrollStackItem>
                <h2><span style={{ color: '#666', marginRight: '0.5rem' }}>03 /</span> QUANTIFIABLE METRICS AUDIT</h2>
                <p>Our Reviewer agent scans bullet points to locate sections that lack measurable value. It flags vague descriptions (e.g. "Worked on React website") and requests quantifiable statistics or outcomes.</p>
              </ScrollStackItem>
              <ScrollStackItem>
                <h2><span style={{ color: '#666', marginRight: '0.5rem' }}>04 /</span> ONE-CLICK RESOLUTION</h2>
                <p>The Corrector agent constructs the final replacement payload. Any flagged defects can be instantly resolved and auto-patched into your draft resume with a single click in the editor desk.</p>
              </ScrollStackItem>
            </ScrollStack>
          </section>

          <MagicBento 
            textAutoHide={false}
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            enableTilt={true}
            enableMagnetism={true}
            clickEffect={true}
            glowColor="255, 255, 255"
          />
          <Agents />
          <Reviews />
          <Footer />
        </>
      )}

      {view === 'templates' && (
        <TemplatesPage 
          setView={setView} 
          onSelectTemplate={handleSelectTemplate} 
          currentResumeData={resumeData}
        />
      )}

      {view === 'workspace' && (
        <Workspace 
          setView={setView} 
          currentTemplate={currentTemplate}
          setCurrentTemplate={setCurrentTemplate}
          file={file}
          setFile={setFile}
          resumeText={resumeText}
          setResumeText={setResumeText}
          jdText={jdText}
          setJdText={setJdText}
          analysisResult={analysisResult}
          setAnalysisResult={setAnalysisResult}
          resumeData={resumeData}
          setResumeData={setResumeData}
        />
      )}
    </div>
  );
}
