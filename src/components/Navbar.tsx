import { useState } from 'react';
import { Bot, Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <nav className="nav-container">
      <div className="container nav-content">
        <a href="#" className="nav-logo">
          <div className="logo-glow">
            <Bot className="logo-icon" size={24} />
          </div>
          <span>Agent<span className="logo-x">X</span></span>
        </a>

        {/* Desktop Navigation */}
        <div className="nav-links-desktop">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="nav-link">
              {link.name}
            </a>
          ))}
        </div>

        <div className="nav-cta-desktop">
          <a href="#pricing" className="btn btn-secondary">
            Book Demo
          </a>
          <a href="#pricing" className="btn btn-primary btn-sm-padding">
            Start free trial <ArrowRight size={16} />
          </a>
        </div>

        {/* Mobile menu button */}
        <button 
          className="mobile-menu-btn" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      <div className={`nav-menu-mobile ${isOpen ? 'is-open' : ''}`}>
        <div className="mobile-links">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="mobile-link"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <div className="mobile-actions">
            <a 
              href="#pricing" 
              className="btn btn-secondary w-full"
              onClick={() => setIsOpen(false)}
            >
              Book Demo
            </a>
            <a 
              href="#pricing" 
              className="btn btn-primary w-full"
              onClick={() => setIsOpen(false)}
            >
              Start free trial <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </div>

      <style>{`
        .nav-container {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          background: rgba(2, 6, 23, 0.7);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(31, 41, 55, 0.4);
          transition: all 0.3s ease;
        }
        
        .nav-content {
          height: 4.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: var(--font-heading);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          text-decoration: none;
        }

        .logo-glow {
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.2);
          border-radius: 10px;
          padding: 0.35rem;
          color: var(--accent-indigo);
          box-shadow: 0 0 15px rgba(99, 102, 241, 0.1);
        }

        .logo-icon {
          animation: float 4s infinite ease-in-out;
        }

        .logo-x {
          background: linear-gradient(135deg, var(--accent-indigo) 0%, var(--accent-violet) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .nav-links-desktop {
          display: none;
          gap: 2rem;
        }

        @media (min-width: 768px) {
          .nav-links-desktop {
            display: flex;
          }
        }

        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.95rem;
          font-weight: 500;
          transition: color 0.2s ease;
        }

        .nav-link:hover {
          color: var(--text-primary);
        }

        .nav-cta-desktop {
          display: none;
          align-items: center;
          gap: 1rem;
        }

        @media (min-width: 768px) {
          .nav-cta-desktop {
            display: flex;
          }
        }

        .btn-sm-padding {
          padding: 0.6rem 1.25rem;
          font-size: 0.9rem;
        }

        .mobile-menu-btn {
          display: block;
          background: transparent;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
        }

        @media (min-width: 768px) {
          .mobile-menu-btn {
            display: none;
          }
        }

        /* Mobile Menu */
        .nav-menu-mobile {
          position: fixed;
          top: 4.5rem;
          left: 0;
          width: 100%;
          height: calc(100vh - 4.5rem);
          background: rgba(2, 6, 23, 0.98);
          backdrop-filter: blur(16px);
          z-index: 999;
          transform: translateY(-100%);
          opacity: 0;
          visibility: hidden;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          border-bottom: 1px solid var(--card-border);
        }

        .nav-menu-mobile.is-open {
          transform: translateY(0);
          opacity: 1;
          visibility: visible;
        }

        .mobile-links {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          padding: 3rem 1.5rem;
          max-width: 480px;
          margin: 0 auto;
        }

        .mobile-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 1.25rem;
          font-weight: 600;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
        }

        .mobile-link:hover {
          color: var(--text-primary);
        }

        .mobile-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2rem;
        }

        .w-full {
          width: 100%;
        }
      `}</style>
    </nav>
  );
}
