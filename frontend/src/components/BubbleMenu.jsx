import { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { Terminal } from 'lucide-react';
import './BubbleMenu.css';

export default function BubbleMenu({
  logo,
  onMenuClick,
  className,
  style,
  menuAriaLabel = 'Toggle menu',
  menuBg = 'var(--bg-primary)',
  menuContentColor = '#ffffff',
  useFixedPosition = true,
  items,
  animationEase = 'back.out(1.5)',
  animationDuration = 0.5,
  staggerDelay = 0.12,
  currentView,
  setView
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showOverlay, setShowOverlay] = useState(false);

  const overlayRef = useRef(null);
  const bubblesRef = useRef([]);
  const labelRefs = useRef([]);

  // Local navigation scroll and view update handler
  const handleItemClick = (e, item) => {
    e.preventDefault();
    
    const bubbles = bubblesRef.current.filter(Boolean);
    const labels = labelRefs.current.filter(Boolean);

    // Click shrink animation on links
    gsap.to(e.currentTarget, {
      scale: 0.9,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onComplete: () => {
        // Trigger close animation sequence
        gsap.to(labels, {
          y: 24,
          autoAlpha: 0,
          duration: 0.2,
          ease: 'power3.in'
        });
        gsap.to(bubbles, {
          scale: 0,
          duration: 0.2,
          ease: 'power3.in',
          onComplete: () => {
            gsap.set(overlayRef.current, { display: 'none' });
            setShowOverlay(false);
            setIsMenuOpen(false);
            onMenuClick?.(false);

            // Execute Navigation
            if (item.href === '#workspace') {
              setView('workspace');
            } else if (item.href === '#landing') {
              setView('landing');
            } else if (item.href === '#templates') {
              setView('templates');
            } else {
              if (currentView !== 'landing') {
                setView('landing');
                setTimeout(() => {
                  const element = document.querySelector(item.href);
                  if (element) element.scrollIntoView({ behavior: 'smooth' });
                }, 150);
              } else {
                const element = document.querySelector(item.href);
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }
            }
          }
        });
      }
    });
  };

  const menuItems = items?.length ? items : [
    {
      label: 'home',
      href: '#home',
      ariaLabel: 'Home',
      rotation: -6,
      hoverStyles: { bgColor: '#ffffff', textColor: '#000000' }
    },
    {
      label: 'process',
      href: '#about',
      ariaLabel: 'System Process',
      rotation: 6,
      hoverStyles: { bgColor: '#ffffff', textColor: '#000000' }
    },
    {
      label: 'templates',
      href: '#templates',
      ariaLabel: 'Templates Gallery',
      rotation: -6,
      hoverStyles: { bgColor: '#ffffff', textColor: '#000000' }
    },
    {
      label: 'agents',
      href: '#agents',
      ariaLabel: 'Agents',
      rotation: 6,
      hoverStyles: { bgColor: '#ffffff', textColor: '#000000' }
    },
    {
      label: currentView === 'workspace' || currentView === 'templates' ? 'exit console' : 'launch desk',
      href: currentView === 'workspace' || currentView === 'templates' ? '#landing' : '#workspace',
      ariaLabel: 'Workspace Console',
      rotation: -6,
      hoverStyles: { bgColor: '#ffffff', textColor: '#000000' }
    }
  ];

  const containerClassName = ['bubble-menu', useFixedPosition ? 'fixed' : 'absolute', className]
    .filter(Boolean)
    .join(' ');

  const handleToggle = () => {
    const nextState = !isMenuOpen;
    if (nextState) setShowOverlay(true);
    setIsMenuOpen(nextState);
    onMenuClick?.(nextState);
  };

  useEffect(() => {
    const overlay = overlayRef.current;
    const bubbles = bubblesRef.current.filter(Boolean);
    const labels = labelRefs.current.filter(Boolean);

    if (!overlay || !bubbles.length) return;

    if (isMenuOpen) {
      gsap.set(overlay, { display: 'flex' });
      gsap.killTweensOf([...bubbles, ...labels]);
      gsap.set(bubbles, { scale: 0, transformOrigin: '50% 50%' });
      gsap.set(labels, { y: 24, autoAlpha: 0 });

      bubbles.forEach((bubble, i) => {
        const delay = i * staggerDelay + gsap.utils.random(-0.05, 0.05);
        const tl = gsap.timeline({ delay });

        tl.to(bubble, {
          scale: 1,
          duration: animationDuration,
          ease: animationEase
        });
        if (labels[i]) {
          tl.to(
            labels[i],
            {
              y: 0,
              autoAlpha: 1,
              duration: animationDuration,
              ease: 'power3.out'
            },
            `-=${animationDuration * 0.9}`
          );
        }
      });
    } else if (showOverlay) {
      gsap.killTweensOf([...bubbles, ...labels]);
      gsap.to(labels, {
        y: 24,
        autoAlpha: 0,
        duration: 0.2,
        ease: 'power3.in'
      });
      gsap.to(bubbles, {
        scale: 0,
        duration: 0.2,
        ease: 'power3.in',
        onComplete: () => {
          gsap.set(overlay, { display: 'none' });
          setShowOverlay(false);
        }
      });
    }
  }, [isMenuOpen, showOverlay, animationEase, animationDuration, staggerDelay]);

  useEffect(() => {
    const handleResize = () => {
      if (isMenuOpen) {
        const bubbles = bubblesRef.current.filter(Boolean);
        const isDesktop = window.innerWidth >= 900;

        bubbles.forEach((bubble, i) => {
          const item = menuItems[i];
          if (bubble && item) {
            const rotation = isDesktop ? (item.rotation ?? 0) : 0;
            gsap.set(bubble, { rotation });
          }
        });
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMenuOpen, menuItems]);

  return (
    <>
      <nav className={containerClassName} style={style} aria-label="Main navigation">
        <div className="bubble logo-bubble" aria-label="Logo" style={{ background: menuBg, border: '1px solid #222' }}>
          <span className="logo-content" style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#fff', fontSize: '0.9rem', fontFamily: 'var(--font-mono)' }}>
            <Terminal size={14} />
            <span>COUNCIL<span style={{ fontWeight: '300', color: '#888' }}>.AI</span></span>
          </span>
        </div>

        <button
          type="button"
          className={`bubble toggle-bubble menu-btn ${isMenuOpen ? 'open' : ''}`}
          onClick={handleToggle}
          aria-label={menuAriaLabel}
          aria-pressed={isMenuOpen}
          style={{ background: menuBg, border: '1px solid #222' }}
        >
          <span className="menu-line" style={{ background: menuContentColor }} />
          <span className="menu-line short" style={{ background: menuContentColor, marginTop: '5px' }} />
        </button>
      </nav>
      {showOverlay && (
        <div
          ref={overlayRef}
          className={`bubble-menu-items ${useFixedPosition ? 'fixed' : 'absolute'}`}
          aria-hidden={!isMenuOpen}
          style={{ backgroundColor: 'rgba(0,0,0,0.95)', backdropFilter: 'blur(10px)' }}
        >
          <ul className="pill-list" role="menu" aria-label="Menu links">
            {menuItems.map((item, idx) => (
              <li key={idx} role="none" className="pill-col">
                <a
                  role="menuitem"
                  href={item.href}
                  onClick={(e) => handleItemClick(e, item)}
                  aria-label={item.ariaLabel || item.label}
                  className="pill-link"
                  style={{
                    fontFamily: 'var(--font-mono)',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    '--item-rot': `${item.rotation ?? 0}deg`,
                    '--pill-bg': 'var(--bg-primary)',
                    '--pill-color': '#ffffff',
                    '--pill-border': '#222222',
                    '--hover-bg': item.hoverStyles?.bgColor || '#ffffff',
                    '--hover-color': item.hoverStyles?.textColor || '#000000',
                    border: '1px solid #222'
                  }}
                  ref={el => {
                    if (el) bubblesRef.current[idx] = el;
                  }}
                >
                  <span
                    className="pill-label"
                    ref={el => {
                      if (el) labelRefs.current[idx] = el;
                    }}
                  >
                    {item.label}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
