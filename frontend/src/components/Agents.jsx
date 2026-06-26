import React, { useState, useEffect } from 'react';
import CardSwap, { Card } from './CardSwap';
import ScrambledText from './ScrambledText';
import { ShieldAlert, FileSearch, CheckCircle2, RefreshCw, PenTool, Sparkles, Server } from 'lucide-react';

export default function Agents() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const agents = [
    {
      icon: <FileSearch size={18} />,
      name: "Checking Agent",
      role: "Structural Integrity",
      desc: "Validates resume layout, sections density, contact info, and chronologies to match structural standards."
    },
    {
      icon: <ShieldAlert size={18} />,
      name: "Mistakes Finder",
      role: "Syntax & Grammar",
      desc: "Performs strict lexical scanning to locate grammar errors, punctuation glitches, and spelling errors."
    },
    {
      icon: <Server size={18} />,
      name: "Reviewer Agent",
      role: "Role Alignment",
      desc: "Scores experience descriptions, verifying depth of responsibilities and use of active job verbs."
    },
    {
      icon: <PenTool size={18} />,
      name: "Corrector Agent",
      role: "Auto-Fix Engine",
      desc: "Formulates precise grammatical edits and professional rewrites ready to be patched with one click."
    },
    {
      icon: <Sparkles size={18} />,
      name: "Suggestion Agent",
      role: "Impact Maximizer",
      desc: "Identifies areas that lack metrics and drafts strategic advice to showcase quantifiable results."
    },
    {
      icon: <RefreshCw size={18} />,
      name: "ATS Optimizer",
      role: "Keyword Compliance",
      desc: "Audits skill arrays against the target Job Description to flag missing key tech skills and tools."
    },
    {
      icon: <CheckCircle2 size={18} />,
      name: "Orchestrator",
      role: "Executive Scoring",
      desc: "Coordinates sub-agent payloads, filters contradictions, and calculates final job-readiness scores."
    }
  ];

  return (
    <section 
      id="agents" 
      style={{
        padding: '6rem 0',
        backgroundColor: 'var(--bg-primary)',
        borderTop: '1px solid #111111',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : '1fr 1.2fr',
          gap: isMobile ? '3rem' : '4rem',
          alignItems: 'center'
        }}>
          {/* Left Column: Slogan Description */}
          <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h2 style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '2rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '1px'
            }}>
              THE ACTIVE AGENT FORCE
            </h2>
            <div style={{ width: '40px', height: '2px', backgroundColor: '#fff' }}></div>
            <ScrambledText
              radius={80}
              duration={1.2}
              speed={0.4}
              scrambleChars=".:*+=@#%&"
              style={{ fontSize: '1.05rem', fontWeight: '300', color: 'var(--text-secondary)' }}
            >
              Our workspace coordinates a council of 7 specialized AI agents. Each agent acts as a dedicated runtime pipeline: checking layout integrity, diagnosing spelling defects, parsing keywords against job descriptions, and constructing auto-apply code suggestions.
            </ScrambledText>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontFamily: 'var(--font-mono)', lineHeight: '1.6' }}>
              &gt; HOVER CARD TO PAUSE SWAP CYCLE<br />
              &gt; CLICK CARD TO ROTATE MANUALLY<br />
              &gt; RUNTIMES LOADED: SECURE_STABLE_7
            </p>
          </div>

          {/* Right Column: Card Swap Stack */}
          <div style={{
            height: isMobile ? '380px' : '520px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'visible'
          }}>
            <CardSwap
              width={isMobile ? 320 : 540}
              height={isMobile ? 230 : 310}
              cardDistance={isMobile ? 18 : 26}
              verticalDistance={isMobile ? 22 : 32}
              delay={4000}
              pauseOnHover={true}
              skewAmount={5}
            >
              {agents.map((agent, idx) => (
                <Card key={idx}>
                  {/* Header */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    borderBottom: '1px solid #1a1a1a',
                    paddingBottom: '0.75rem',
                    width: '100%'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <div style={{ color: '#aaa' }}>{agent.icon}</div>
                      <span style={{ fontWeight: '600', fontSize: '0.95rem', fontFamily: 'var(--font-mono)' }}>{agent.name}</span>
                    </div>
                    <span style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: '0.65rem',
                      color: '#44ff44',
                      backgroundColor: 'rgba(68, 255, 68, 0.05)',
                      border: '1px solid rgba(68, 255, 68, 0.15)',
                      padding: '0.1rem 0.5rem'
                    }}>
                      STANDBY
                    </span>
                  </div>

                  {/* Subheader */}
                  <div style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.75rem',
                    color: 'var(--text-secondary)'
                  }}>
                    SYSTEM_ROLE: {agent.role}
                  </div>

                  {/* Description */}
                  <p style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    lineHeight: '1.45',
                    marginTop: '0.25rem'
                  }}>
                    {agent.desc}
                  </p>
                </Card>
              ))}
            </CardSwap>
          </div>
        </div>
      </div>
    </section>
  );
}
