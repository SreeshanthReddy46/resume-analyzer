import React from 'react';
import { motion } from 'framer-motion';
import BorderGlow from './BorderGlow';
import { HelpCircle, CheckSquare, Shield, Sliders } from 'lucide-react';

export default function About() {
  const steps = [
    {
      icon: <Shield size={24} />,
      title: "1. Secure Ingestion",
      desc: "Upload your resume PDF. The text is parsed locally in our Python environment. Your personal information remains safe."
    },
    {
      icon: <HelpCircle size={24} />,
      title: "2. Agent Council",
      desc: "7 specialized, discrete agents analyze your layout, grammar, ATS compatibility, metrics, and role alignment."
    },
    {
      icon: <Sliders size={24} />,
      title: "3. Direct Correction",
      desc: "The corrector agent formulates precise, copy-paste corrections. No code prompts are exposed on the client side."
    },
    {
      icon: <CheckSquare size={24} />,
      title: "4. One-Click Compile",
      desc: "Apply recommendations with a single click. The document updates instantly. Export a print-ready vector PDF."
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 35 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 90, damping: 16 } 
    }
  };

  return (
    <section 
      id="about" 
      style={{
        padding: '6rem 0',
        backgroundColor: 'var(--bg-primary)',
        borderTop: '1px solid #111111'
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '2rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '1px',
            marginBottom: '1rem'
          }}>
            THE SYSTEM PROCESS
          </h2>
          <div style={{ width: '40px', height: '2px', backgroundColor: '#fff', margin: '0 auto' }}></div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '2rem'
          }}
        >
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ 
                y: -6, 
                transition: { duration: 0.2, ease: 'easeOut' } 
              }}
              style={{ display: 'grid' }}
            >
              <BorderGlow
                edgeSensitivity={30}
                glowColor="0 0 90"
                backgroundColor="var(--bg-secondary)"
                borderRadius={0}
                glowRadius={35}
                glowIntensity={0.8}
                coneSpread={25}
                animated={true}
                colors={['#ffffff', '#888888', '#222222']}
              >
                <div style={{
                  padding: '2rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2rem',
                  height: '100%',
                  textAlign: 'left'
                }}>
                  <div style={{
                    color: '#ffffff',
                    backgroundColor: '#121212',
                    width: '50px',
                    height: '50px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid #222'
                  }}>
                    {step.icon}
                  </div>
                  <h3 style={{
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    letterSpacing: '0.5px'
                  }}>
                    {step.title}
                  </h3>
                  <p style={{
                    fontSize: '0.9rem',
                    color: 'var(--text-secondary)',
                    lineHeight: '1.5'
                  }}>
                    {step.desc}
                  </p>
                </div>
              </BorderGlow>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
