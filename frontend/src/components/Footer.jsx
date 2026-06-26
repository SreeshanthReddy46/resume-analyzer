import React from 'react';
import TextType from './TextType';
import { Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: 'var(--bg-primary)',
      borderTop: '2px solid #1a1a1a',
      padding: '5rem 0 3rem 0',
      color: 'var(--text-muted)',
      fontFamily: 'var(--font-mono)',
      fontSize: '0.8rem',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Scanning laser boundary line animation */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '1px',
        background: 'linear-gradient(90deg, transparent, #fff, transparent)',
        animation: 'scan-laser 5s infinite linear'
      }} />
      <style>{`
        @keyframes scan-laser {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>

      <div className="container" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '3rem'
      }}>
        
        {/* Massive COUNCIL Center title with typing loop animation */}
        <div style={{
          height: '100px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'visible',
          width: '100%'
        }}>
          <TextType 
            text={["COUNCIL", "COUNCIL.AI", "LOCAL RUNTIME", "MULTI-AGENTS"]}
            typingSpeed={60}
            pauseDuration={3000}
            deletingSpeed={40}
            showCursor={true}
            cursorCharacter="▋"
            loop={true}
            style={{
              fontSize: 'calc(2.2rem + 3.2vw)',
              fontWeight: '900',
              textTransform: 'uppercase',
              color: '#ffffff',
              fontFamily: 'var(--font-sans)',
              letterSpacing: '12px',
              opacity: 0.8,
              textShadow: '0 0 20px rgba(255, 255, 255, 0.25)',
              cursor: 'default',
              userSelect: 'none',
              lineHeight: 0.9,
              display: 'inline-block'
            }}
          />
        </div>

        {/* Bottom copyrights */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem',
          width: '100%',
          borderTop: '1px solid #111',
          paddingTop: '2rem'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <Shield size={14} style={{ color: '#44ff44', animation: 'pulse 2s infinite' }} />
            <span>SECURE ENCRYPTED LOCAL RUNTIME</span>
          </div>
          <div style={{ fontSize: '0.75rem', color: '#444' }}>
            &copy; {new Date().getFullYear()} COUNCIL.AI &bull; LOCAL SANDBOX V1.0.0
          </div>
        </div>
      </div>
    </footer>
  );
}
