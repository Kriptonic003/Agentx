import { GitFork, Brain, ShieldCheck, Zap, ArrowRight } from 'lucide-react';

const FEATURE_ITEMS = [
  {
    icon: GitFork,
    title: 'Multi-channel orchestration',
    description: 'Connect Slack, Notion, GitHub, databases, and APIs. Ship tasks from one centralized interface seamlessly.',
    color: 'var(--accent-indigo)'
  },
  {
    icon: Brain,
    title: 'Context-aware actions',
    description: 'AgentX ingests your documents, tickets, code, and chat transcripts to take accurate actions with rich semantic context.',
    color: 'var(--accent-violet)'
  },
  {
    icon: ShieldCheck,
    title: 'Secure by design',
    description: 'Enterprise-grade authentication, role-based access control (RBAC), data encryption, and comprehensive audit logs.',
    color: 'var(--accent-green)'
  },
  {
    icon: Zap,
    title: 'Natural language workflows',
    description: 'Simply describe the desired business or engineering outcome; AgentX automatically builds, schedules, and runs the workflow.',
    color: 'var(--accent-cyan)'
  }
];

export default function Features() {
  return (
    <section id="features" className="section section-alt features-section">
      <div className="container">
        
        <div className="section-header">
          <span className="section-badge">Capabilities</span>
          <h2 className="section-title">Designed for modern operation & engineering teams</h2>
          <p className="section-subtitle">
            AgentX works alongside your current tech stack to automate the repetitive parts of your day.
          </p>
        </div>

        <div className="features-grid">
          {FEATURE_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <div key={index} className="card feature-card">
                <div className="feature-icon-wrapper" style={{ '--icon-color': item.color } as React.CSSProperties}>
                  <Icon size={24} className="feature-icon" />
                </div>
                <h3 className="feature-card-title">{item.title}</h3>
                <p className="feature-card-desc">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Mid-page CTA Banner */}
        <div className="mid-cta-card">
          <div className="mid-cta-glow"></div>
          <div className="mid-cta-content">
            <div className="mid-cta-left">
              <h4>Ready to see how AgentX fits into your stack?</h4>
              <p>Explore workflows custom-built for your engineers, designers, and support teams.</p>
            </div>
            <div className="mid-cta-right">
              <a href="#pricing" className="btn btn-primary">
                See AgentX in action <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        .features-section {
          position: relative;
          background: #020617; /* Solid near-black as required */
          border-top: 1px solid rgba(31, 41, 55, 0.4);
          border-bottom: 1px solid rgba(31, 41, 55, 0.4);
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.75rem;
        }

        .section-badge {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent-indigo);
          font-weight: 700;
          background: rgba(99, 102, 241, 0.08);
          padding: 0.35rem 0.75rem;
          border-radius: 9999px;
          border: 1px solid rgba(99, 102, 241, 0.2);
        }

        .section-title {
          font-size: 2.25rem;
          max-width: 600px;
        }

        .section-subtitle {
          max-width: 500px;
          font-size: 1rem;
          color: var(--text-secondary);
        }

        .features-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          margin-bottom: 5rem;
        }

        @media (min-width: 640px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .feature-card {
          text-align: left;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1rem;
          background: rgba(3, 7, 18, 0.4);
        }

        .feature-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 0.65rem;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          color: var(--icon-color, var(--accent-indigo));
          transition: all 0.3s ease;
        }

        .feature-card:hover .feature-icon-wrapper {
          background: rgba(255, 255, 255, 0.05);
          transform: scale(1.05);
        }

        .feature-card-title {
          font-size: 1.2rem;
          font-weight: 600;
        }

        .feature-card-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        /* Mid page CTA card */
        .mid-cta-card {
          position: relative;
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.4) 0%, rgba(3, 7, 18, 0.6) 100%);
          border: 1px solid var(--card-border);
          border-radius: 16px;
          padding: 2.5rem;
          overflow: hidden;
          backdrop-filter: blur(10px);
        }

        .mid-cta-card:hover {
          border-color: var(--card-border-hover);
        }

        .mid-cta-glow {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 300px;
          height: 150px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .mid-cta-content {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          text-align: left;
          align-items: flex-start;
          justify-content: space-between;
        }

        @media (min-width: 768px) {
          .mid-cta-content {
            flex-direction: row;
            align-items: center;
          }
        }

        .mid-cta-left h4 {
          font-size: 1.35rem;
          margin-bottom: 0.5rem;
        }

        .mid-cta-left p {
          font-size: 0.95rem;
          color: var(--text-secondary);
        }

        .mid-cta-right {
          width: 100%;
          display: flex;
        }

        @media (min-width: 768px) {
          .mid-cta-right {
            width: auto;
          }
        }

        .mid-cta-right .btn {
          width: 100%;
        }

        @media (min-width: 768px) {
          .mid-cta-right .btn {
            width: auto;
          }
        }
      `}</style>
    </section>
  );
}
