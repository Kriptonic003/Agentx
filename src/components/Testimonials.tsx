import { Star } from 'lucide-react';

const TESTIMONIALS = [
  {
    name: 'Sarah Jenkins',
    role: 'Head of Operations',
    company: 'Aether Tech',
    initials: 'SJ',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
    quote: 'AgentX cut our release sync overhead by over 80%. It feels like having an extra operations engineer working 24/7 with zero context-switching issues.'
  },
  {
    name: 'Marcus Chen',
    role: 'Lead Product Manager',
    company: 'Vertex Systems',
    initials: 'MC',
    gradient: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
    quote: 'We sync all customer feedback from Intercom directly to Jira tickets, and broadcast summaries to Slack. AgentX handles every API edge case flawlessly.'
  },
  {
    name: 'Elena Rostova',
    role: 'Director of Security',
    company: 'Nexus Inc',
    initials: 'ER',
    gradient: 'linear-gradient(135deg, #22c55e 0%, #10b981 100%)',
    quote: 'Security is paramount for us. AgentX\'s enterprise authorization models, sandboxed executions, and full log audits gave our compliance team peace of mind.'
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section-alt testimonials-section">
      <div className="container">
        
        <div className="testimonials-header">
          <span className="section-badge">Testimonials</span>
          <p className="trust-subheader-text">Loved by product, security, and operations teams at</p>
          <h2 className="section-title">Built to automate, trusted to secure</h2>
        </div>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((t, index) => (
            <div key={index} className="card testimonial-card">
              {/* Rating stars */}
              <div className="stars-row">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="var(--accent-indigo)" className="star-icon" />
                ))}
              </div>
              
              <blockquote className="testimonial-quote">
                "{t.quote}"
              </blockquote>

              <div className="testimonial-user">
                <div 
                  className="user-avatar" 
                  style={{ background: t.gradient }}
                >
                  {t.initials}
                </div>
                <div className="user-details">
                  <div className="user-name">{t.name}</div>
                  <div className="user-role">{t.role}, <span className="company-text">{t.company}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style>{`
        .testimonials-section {
          background: #020617; /* Solid near-black as required */
          border-top: 1px solid rgba(31, 41, 55, 0.4);
          border-bottom: 1px solid rgba(31, 41, 55, 0.4);
          position: relative;
        }

        .testimonials-header {
          text-align: center;
          margin-bottom: 4.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }

        .trust-subheader-text {
          font-size: 0.9rem;
          color: var(--text-secondary);
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-top: 0.5rem;
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .testimonials-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .testimonial-card {
          text-align: left;
          background: rgba(3, 7, 18, 0.4);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
          gap: 1.5rem;
        }

        .stars-row {
          display: flex;
          gap: 0.2rem;
        }

        .star-icon {
          color: var(--accent-indigo);
        }

        .testimonial-quote {
          font-size: 0.95rem;
          color: var(--text-primary);
          line-height: 1.6;
          font-style: italic;
          font-weight: 400;
          flex: 1;
        }

        .testimonial-user {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-top: 1rem;
        }

        .user-avatar {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 0.05em;
        }

        .user-details {
          display: flex;
          flex-direction: column;
        }

        .user-name {
          font-size: 0.95rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .user-role {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .company-text {
          color: var(--accent-indigo);
          font-weight: 500;
        }
      `}</style>
    </section>
  );
}
