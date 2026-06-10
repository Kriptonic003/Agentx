import { Bot, ArrowRight, Send } from 'lucide-react';
import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <footer className="footer">
      <div className="glow-bg footer-glow"></div>
      
      {/* Bottom CTA Block */}
      <div className="container bottom-cta-section">
        <div className="bottom-cta-card">
          <div className="bottom-cta-glow"></div>
          <div className="bottom-cta-content">
            <h2 className="bottom-cta-title">Ready to ship your first workflow?</h2>
            <p className="bottom-cta-subtitle">
              Deploy autonomous AI agents in minutes. Free forever tier, no credit card required.
            </p>
            <div className="bottom-cta-actions">
              <a href="#pricing" className="btn btn-primary btn-lg">
                Start free trial <ArrowRight size={18} />
              </a>
              <a href="#pricing" className="btn btn-secondary btn-lg">
                Book a demo
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container footer-main">
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-col-brand">
            <a href="#" className="footer-logo">
              <div className="logo-glow-sm">
                <Bot className="logo-icon-sm" size={18} />
              </div>
              <span>Agent<span className="logo-x">X</span></span>
            </a>
            <p className="brand-tagline">
              The AI copilot for teams. Automate workflows, read context, and execute tasks across tools seamlessly.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-heading">Product</h4>
            <ul className="footer-links">
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#testimonials">Testimonials</a></li>
              <li><a href="#">Security Guards</a></li>
            </ul>
          </div>

          {/* Docs / Resources */}
          <div className="footer-col">
            <h4 className="footer-heading">Resources</h4>
            <ul className="footer-links">
              <li><a href="#">Documentation</a></li>
              <li><a href="#">API Reference</a></li>
              <li><a href="#">System Status</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Newsletter / Contact */}
          <div className="footer-col-newsletter">
            <h4 className="footer-heading">Stay updated</h4>
            <p className="newsletter-text">Subscribe to our newsletter for AI operations tips.</p>
            <form onSubmit={handleSubscribe} className="newsletter-form">
              <input 
                type="email" 
                placeholder="you@company.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="newsletter-input"
                required
              />
              <button type="submit" className="newsletter-submit" aria-label="Subscribe">
                {subscribed ? '✓' : <Send size={14} />}
              </button>
            </form>
            {subscribed && <span className="newsletter-success">Thank you for subscribing!</span>}
            
            <div className="social-row">
              <a href="https://github.com" className="social-link" aria-label="GitHub">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                  <path d="M9 18c-4.51 2-5-2-7-2"></path>
                </svg>
              </a>
              <a href="https://twitter.com" className="social-link" aria-label="Twitter">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </a>
              <a href="https://linkedin.com" className="social-link" aria-label="LinkedIn">
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Rights Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-content">
          <p className="copyright-text">
            &copy; 2026 AgentX, Inc. All rights reserved.
          </p>
          <div className="bottom-meta-cta">
            <span className="bottom-meta-text">Stay ahead with AI-native operations</span>
            <a href="#pricing" className="btn btn-ghost btn-xs">
              Join beta <ArrowRight size={12} style={{ marginLeft: '2px' }} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .footer {
          position: relative;
          background: #020617;
          border-top: 1px solid var(--card-border);
          overflow: hidden;
          padding-top: 4rem;
        }

        .footer-glow {
          bottom: -50px;
          left: 50%;
          transform: translateX(-50%);
          width: 500px;
          height: 200px;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.05) 0%, transparent 70%);
        }

        /* Bottom CTA Card styles */
        .bottom-cta-section {
          margin-bottom: 5rem;
        }

        .bottom-cta-card {
          position: relative;
          background: linear-gradient(135deg, rgba(15, 23, 42, 0.5) 0%, rgba(3, 7, 18, 0.7) 100%);
          border: 1px solid var(--card-border);
          border-radius: 24px;
          padding: 4rem 2rem;
          overflow: hidden;
          text-align: center;
          box-shadow: var(--glow-shadow);
        }

        .bottom-cta-glow {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, transparent 60%);
          pointer-events: none;
        }

        .bottom-cta-content {
          position: relative;
          z-index: 2;
          max-width: 600px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1.25rem;
        }

        .bottom-cta-title {
          font-size: 2.25rem;
        }

        .bottom-cta-subtitle {
          font-size: 1.05rem;
          color: var(--text-secondary);
        }

        .bottom-cta-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 1.5rem;
          width: 100%;
          max-width: 400px;
          justify-content: center;
        }

        @media (min-width: 480px) {
          .bottom-cta-actions {
            flex-direction: row;
          }
        }

        .bottom-cta-actions .btn {
          flex: 1;
        }

        /* Footer Main Link rows */
        .footer-main {
          padding-bottom: 3.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2.5rem;
        }

        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 1.5fr 1fr 1fr 1.5fr;
          }
        }

        .footer-col-brand {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          text-align: left;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-family: var(--font-heading);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          text-decoration: none;
        }

        .logo-glow-sm {
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.2);
          border-radius: 6px;
          padding: 0.25rem;
          color: var(--accent-indigo);
        }

        .logo-x {
          background: linear-gradient(135deg, var(--accent-indigo) 0%, var(--accent-violet) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .brand-tagline {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        .footer-col {
          text-align: left;
        }

        .footer-heading {
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
          font-weight: 600;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links a {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.2s ease;
        }

        .footer-links a:hover {
          color: var(--text-primary);
        }

        .footer-col-newsletter {
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .newsletter-text {
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .newsletter-form {
          display: flex;
          position: relative;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--card-border);
          border-radius: 8px;
          overflow: hidden;
          width: 100%;
          max-width: 280px;
        }

        .newsletter-input {
          flex: 1;
          background: transparent;
          border: none;
          padding: 0.65rem 0.85rem;
          color: var(--text-primary);
          font-size: 0.85rem;
          outline: none;
        }

        .newsletter-input::placeholder {
          color: var(--text-muted);
        }

        .newsletter-submit {
          background: var(--card-border);
          color: var(--text-primary);
          border: none;
          padding: 0 0.85rem;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .newsletter-submit:hover {
          background: var(--accent-indigo);
          color: white;
        }

        .newsletter-success {
          font-size: 0.75rem;
          color: var(--accent-green);
        }

        .social-row {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 2.25rem;
          height: 2.25rem;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--card-border);
          color: var(--text-secondary);
          transition: all 0.2s ease;
          text-decoration: none;
        }

        .social-link:hover {
          background: rgba(99, 102, 241, 0.1);
          border-color: var(--accent-indigo);
          color: var(--text-primary);
          transform: translateY(-2px);
        }

        /* Rights Bar */
        .footer-bottom {
          padding: 1.5rem 0;
          background: #01040f;
          font-size: 0.8rem;
        }

        .footer-bottom-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          align-items: center;
          justify-content: space-between;
        }

        @media (min-width: 768px) {
          .footer-bottom-content {
            flex-direction: row;
          }
        }

        .copyright-text {
          color: var(--text-muted);
        }

        .bottom-meta-cta {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .bottom-meta-text {
          color: var(--text-secondary);
        }

        .btn-xs {
          padding: 0.25rem 0.5rem;
          font-size: 0.75rem;
          border-radius: 4px;
        }
      `}</style>
    </footer>
  );
}
