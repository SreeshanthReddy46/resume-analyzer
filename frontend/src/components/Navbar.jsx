import React from 'react';
import { Terminal, Activity } from 'lucide-react';

export default function Navbar({ currentView, setView }) {
  const handleScroll = (id) => {
    if (currentView !== 'landing') {
      setView('landing');
      // Delay slightly to allow landing view to mount
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100%',
      backgroundColor: 'rgba(0, 0, 0, 0.85)',
      backdropFilter: 'blur(10px)',
      borderBottom: '1px solid #1a1a1a',
      zIndex: 100,
      height: '70px',
      display: 'flex',
      alignItems: 'center'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        width: '100%'
      }}>
        {/* Logo */}
        <div 
          onClick={() => setView('landing')} 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.5rem', 
            cursor: 'pointer',
            fontFamily: 'var(--font-mono)',
            fontWeight: 'bold',
            fontSize: '1.2rem',
            letterSpacing: '1.5px'
          }}
        >
          <Terminal size={20} />
          <span>COUNCIL<span style={{ fontWeight: '300', color: '#888' }}>.AI</span></span>
        </div>

        {/* Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
          {currentView === 'landing' && (
            <>
              <button 
                onClick={() => handleScroll('home')} 
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-mono)',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.color = '#fff'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
              >
                HOME
              </button>
              <button 
                onClick={() => handleScroll('about')} 
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-mono)',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.color = '#fff'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
              >
                ABOUT
              </button>
              <button 
                onClick={() => handleScroll('agents')} 
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                  fontSize: '0.9rem',
                  fontFamily: 'var(--font-mono)',
                  transition: 'color 0.2s'
                }}
                onMouseEnter={(e) => e.target.style.color = '#fff'}
                onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
              >
                AGENTS
              </button>
            </>
          )}

          {currentView === 'workspace' ? (
            <button 
              className="btn-secondary" 
              onClick={() => setView('landing')}
              style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
            >
              EXIT WORKSPACE
            </button>
          ) : (
            <button 
              className="btn-primary" 
              onClick={() => setView('workspace')}
              style={{ padding: '0.5rem 1.2rem', fontSize: '0.8rem' }}
            >
              GET STARTED
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
