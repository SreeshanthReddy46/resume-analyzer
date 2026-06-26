import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, ArrowRight } from 'lucide-react';

export default function Home({ setView }) {
  return (
    <section 
      id="home" 
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '80px',
        backgroundColor: 'var(--bg-primary)',
        position: 'relative'
      }}
    >
      {/* Background Grid Pattern */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundImage: 'radial-gradient(circle at 1px 1px, #111 1px, transparent 0)',
        backgroundSize: '32px 32px',
        zIndex: 1,
        pointerEvents: 'none'
      }}></div>

      <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            backgroundColor: '#0c0c0c',
            border: '1px solid #1c1c1c',
            padding: '0.4rem 1rem',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem',
            letterSpacing: '1px',
            color: '#a0a0a0',
            marginBottom: '2rem'
          }}>
            <Cpu size={14} /> SECURE PYTHON AGENT RUNTIME
          </div>

          <h1 style={{
            fontFamily: 'var(--font-mono)',
            fontSize: 'calc(2.5rem + 2vw)',
            fontWeight: 'bold',
            letterSpacing: '-1.5px',
            lineHeight: 1.1,
            textTransform: 'uppercase',
            maxWidth: '900px',
            margin: '0 auto 1.5rem auto'
          }}>
            Optimize Your Resume with a <span style={{ color: '#fff', textDecoration: 'underline', textUnderlineOffset: '8px' }}>Council</span> of AI Agents
          </h1>

          <p style={{
            fontSize: 'calc(1rem + 0.2vw)',
            color: 'var(--text-secondary)',
            maxWidth: '650px',
            margin: '0 auto 2.5rem auto',
            fontWeight: '300'
          }}>
            Upload your resume and define your target job. 7 specialized local Python agents analyze, debug, correct, and restructure your resume to ATS perfection in real time.
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem',
            flexWrap: 'wrap'
          }}>
            <button 
              className="btn-primary" 
              onClick={() => setView('workspace')}
              style={{ padding: '1rem 2.2rem', fontSize: '1rem' }}
            >
              GET STARTED <ArrowRight size={18} />
            </button>
            <button 
              className="btn-secondary" 
              onClick={() => {
                const aboutEl = document.getElementById('about');
                if (aboutEl) aboutEl.scrollIntoView({ behavior: 'smooth' });
              }}
              style={{ padding: '1rem 2.2rem', fontSize: '1rem' }}
            >
              HOW IT WORKS
            </button>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '2rem',
            marginTop: '4rem',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-mono)',
            fontSize: '0.8rem'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <ShieldCheck size={16} /> 100% PRIVATE &amp; ENCRYPTED
            </span>
            <span>&bull;</span>
            <span>NO DATA EXPOSURE</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
