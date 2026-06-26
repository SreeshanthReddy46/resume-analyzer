import React from 'react';
import { Star } from 'lucide-react';
import './Reviews.css';

export default function Reviews() {
  const reviewData = [
    {
      name: "Marcus T.",
      role: "React Developer",
      rating: 5,
      content: "My old CV ATS score was 52%. After running the corrector agent, I instantly filled key technology keyword gaps. Passed my screening at Vercel!"
    },
    {
      name: "Elena R.",
      role: "Backend Architect",
      rating: 5,
      content: "Having 7 agents audit my bullet points felt like an automated peer review. The suggestions helped me quantify metrics and achievements."
    },
    {
      name: "Devon W.",
      role: "Security Specialist",
      rating: 5,
      content: "The local python runtime parsing is a game changer. I didn't want my career history ingested by public models. Completely secure and local."
    },
    {
      name: "Sophia L.",
      role: "UX Engineer",
      rating: 5,
      content: "Stunning developer desk. Applying the Corrector's suggestions updated my A4 print layout instantly. Got an interview at Stripe within a week!"
    },
    {
      name: "Liam K.",
      role: "Full Stack Developer",
      rating: 5,
      content: "The ATS Optimizer spotted missing REST API and AWS keywords in my experience. The speedometer dialed up from 60 to 92 ATS score!"
    }
  ];

  // Double the array for seamless infinite looping scroll
  const loopData = [...reviewData, ...reviewData];

  return (
    <section 
      id="reviews" 
      className="reviews-section"
    >
      <div className="container" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
        <h2 style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '2rem',
          fontWeight: 'bold',
          textTransform: 'uppercase',
          letterSpacing: '1px',
          marginBottom: '1rem'
        }}>
          COMMUNITY FEEDBACK
        </h2>
        <div style={{ width: '40px', height: '2px', backgroundColor: '#fff', margin: '0 auto' }}></div>
      </div>

      <div className="reviews-marquee">
        <div className="reviews-track">
          {loopData.map((rev, idx) => (
            <div key={idx} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <span className="reviewer-name">{rev.name}</span>
                  <span className="reviewer-role">{rev.role}</span>
                </div>
                <div className="reviewer-rating">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} size={13} fill="#ffffff" stroke="#ffffff" />
                  ))}
                </div>
              </div>
              <p className="review-content">
                &ldquo;{rev.content}&rdquo;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
