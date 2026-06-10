import { useState, useEffect } from 'react';
import { ArrowRight, Play, CheckCircle2, Terminal, Shield, Sparkles, MessageSquare } from 'lucide-react';

const SIMULATED_STEPS = [
  { type: 'input', text: 'Sync Jira release tickets to #product-updates and create git tag' },
  { type: 'process', text: 'Connecting to Jira API... Done.' },
  { type: 'process', text: 'Fetched 4 resolved issues for release version v1.2.4.' },
  { type: 'process', text: 'Formatting release summary using LLM... Done.' },
  { type: 'slack', text: 'Slack message posted: "🚀 Version v1.2.4 is live!"' },
  { type: 'git', text: 'GitHub tag v1.2.4 created & release drafted.' },
  { type: 'success', text: 'Workflow completed successfully in 4.2 seconds!' }
];

export default function Hero() {
  const [stepIndex, setStepIndex] = useState(0);
  const [visibleLogs, setVisibleLogs] = useState<typeof SIMULATED_STEPS>([]);
  const [typedInput, setTypedInput] = useState('');
  const [isTyping, setIsTyping] = useState(true);

  // Typewriter effect for user input, then step-by-step logs
  useEffect(() => {
    if (stepIndex === 0 && isTyping) {
      const fullText = SIMULATED_STEPS[0].text;
      if (typedInput.length < fullText.length) {
        const timeout = setTimeout(() => {
          setTypedInput(fullText.slice(0, typedInput.length + 1));
        }, 40);
        return () => clearTimeout(timeout);
      } else {
        setIsTyping(false);
        const timeout = setTimeout(() => {
          setVisibleLogs([SIMULATED_STEPS[0]]);
          setStepIndex(1);
        }, 800);
        return () => clearTimeout(timeout);
      }
    } else if (stepIndex > 0 && stepIndex < SIMULATED_STEPS.length) {
      const timeout = setTimeout(() => {
        setVisibleLogs((prev) => [...prev, SIMULATED_STEPS[stepIndex]]);
        setStepIndex((prev) => prev + 1);
      }, 1200);
      return () => clearTimeout(timeout);
    } else if (stepIndex === SIMULATED_STEPS.length) {
      const timeout = setTimeout(() => {
        // Reset simulation
        setStepIndex(0);
        setVisibleLogs([]);
        setTypedInput('');
        setIsTyping(true);
      }, 6000);
      return () => clearTimeout(timeout);
    }
  }, [stepIndex, typedInput, isTyping]);

  return (
    <section className="hero-section">
      <div className="glow-bg hero-glow-1"></div>
      <div className="glow-bg hero-glow-2"></div>
      
      <div className="container hero-grid">
        <div className="hero-content">
          <div className="tagline-badge">
            <Sparkles size={14} className="tagline-badge-icon" />
            <span>Introducing AgentX 2.0</span>
          </div>

          <h1 className="hero-title">
            AgentX is your <span className="text-gradient">AI teammate</span> for work that matters.
          </h1>
          
          <p className="hero-subtitle">
            Automate complex workflows, summarize project context, and act across your engineering and product tools in seconds.
          </p>

          <div className="hero-ctas">
            <a href="#pricing" className="btn btn-primary btn-lg">
              Start free trial <ArrowRight size={18} />
            </a>
            <a href="#pricing" className="btn btn-secondary btn-lg">
              <Play size={16} fill="white" /> Book a live demo
            </a>
          </div>

          <div className="trust-row">
            <span className="trust-text">Trusted by fast-moving teams at:</span>
            <div className="trust-logos">
              <span className="logo-placeholder">AETHER</span>
              <span className="logo-placeholder">VERTEX</span>
              <span className="logo-placeholder">NEXUS</span>
              <span className="logo-placeholder">PRISM</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="console-wrapper">
            <div className="console-header">
              <div className="console-dots">
                <span className="dot dot-red"></span>
                <span className="dot dot-yellow"></span>
                <span className="dot dot-green"></span>
              </div>
              <div className="console-title">
                <Terminal size={14} /> agentx-workspace
              </div>
              <div className="console-status">
                <span className="status-indicator"></span> Active
              </div>
            </div>
            
            <div className="console-body">
              {/* Input section simulating user prompt */}
              <div className="console-prompt-box">
                <span className="prompt-label">Prompt:</span>
                <div className="prompt-input-sim">
                  {typedInput}
                  {isTyping && <span className="cursor">|</span>}
                </div>
              </div>

              {/* Action Logs */}
              <div className="console-logs">
                {visibleLogs.slice(1).map((log, index) => (
                  <div key={index} className={`console-log-row log-${log.type}`}>
                    {log.type === 'success' ? (
                      <CheckCircle2 size={16} className="log-icon" />
                    ) : log.type === 'slack' || log.type === 'git' ? (
                      <MessageSquare size={16} className="log-icon" />
                    ) : (
                      <span className="log-bullet">&gt;</span>
                    )}
                    <span className="log-text">{log.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Subtle dashboard panel stats */}
            <div className="console-footer">
              <div className="footer-stat">
                <Shield size={14} /> <span>100% Safe Execution</span>
              </div>
              <div className="footer-stat">
                <span>API Status: <b>Connected</b></span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          position: relative;
          padding: 8rem 0 5rem 0;
          overflow: hidden;
          background-color: var(--bg-primary);
        }

        .hero-glow-1 {
          top: -10%;
          left: 10%;
          width: 300px;
          height: 300px;
          background: rgba(99, 102, 241, 0.15);
        }

        .hero-glow-2 {
          bottom: 20%;
          right: 10%;
          width: 250px;
          height: 250px;
          background: rgba(168, 85, 247, 0.1);
        }

        .hero-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 3.5rem;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        @media (min-width: 1024px) {
          .hero-grid {
            grid-template-columns: 1.1fr 0.9fr;
          }
        }

        .hero-content {
          text-align: left;
        }

        .tagline-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          background: rgba(99, 102, 241, 0.08);
          border: 1px solid rgba(99, 102, 241, 0.2);
          color: #a5b4fc;
          font-size: 0.85rem;
          font-weight: 500;
          margin-bottom: 1.5rem;
          animation: float 5s infinite ease-in-out;
        }

        .tagline-badge-icon {
          color: var(--accent-indigo);
        }

        .hero-title {
          font-size: 3rem;
          line-height: 1.15;
          margin-bottom: 1.5rem;
        }

        @media (min-width: 768px) {
          .hero-title {
            font-size: 3.8rem;
          }
        }

        .hero-subtitle {
          font-size: 1.1rem;
          color: var(--text-secondary);
          margin-bottom: 2.5rem;
          max-width: 580px;
          line-height: 1.5;
        }

        @media (min-width: 768px) {
          .hero-subtitle {
            font-size: 1.25rem;
          }
        }

        .hero-ctas {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 3.5rem;
        }

        @media (min-width: 480px) {
          .hero-ctas {
            flex-direction: row;
          }
        }

        .btn-lg {
          padding: 0.875rem 2rem;
          font-size: 1.05rem;
        }

        .trust-row {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .trust-text {
          font-size: 0.85rem;
          color: var(--text-muted);
          font-weight: 500;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .trust-logos {
          display: flex;
          align-items: center;
          gap: 1.75rem;
          flex-wrap: wrap;
        }

        .logo-placeholder {
          font-family: var(--font-heading);
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--text-muted);
          letter-spacing: 0.1em;
          opacity: 0.55;
          transition: opacity 0.3s ease;
        }

        .logo-placeholder:hover {
          opacity: 0.9;
        }

        /* Console Interface Styles */
        .hero-visual {
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .console-wrapper {
          width: 100%;
          max-width: 500px;
          height: 380px;
          background: rgba(3, 7, 18, 0.65);
          border: 1px solid var(--card-border);
          border-radius: 12px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5), var(--glow-shadow);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          backdrop-filter: blur(20px);
          animation: float 6s infinite ease-in-out;
        }

        .console-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 1rem;
          background: rgba(15, 23, 42, 0.4);
          border-bottom: 1px solid var(--card-border);
        }

        .console-dots {
          display: flex;
          gap: 0.35rem;
        }

        .dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
        }

        .dot-red { background: #ef4444; }
        .dot-yellow { background: #f59e0b; }
        .dot-green { background: #10b981; }

        .console-title {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .console-status {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .status-indicator {
          width: 6px;
          height: 6px;
          background-color: var(--accent-green);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--accent-green);
          display: inline-block;
        }

        .console-body {
          flex: 1;
          padding: 1.25rem;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          overflow-y: auto;
          text-align: left;
        }

        .console-prompt-box {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 8px;
          padding: 0.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .prompt-label {
          color: var(--accent-indigo);
          font-size: 0.75rem;
          font-weight: 600;
        }

        .prompt-input-sim {
          color: var(--text-primary);
          line-height: 1.4;
        }

        .cursor {
          animation: pulseGlow 1s infinite;
          color: var(--accent-indigo);
          font-weight: bold;
        }

        .console-logs {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .console-log-row {
          display: flex;
          align-items: flex-start;
          gap: 0.5rem;
          line-height: 1.4;
        }

        .log-icon {
          margin-top: 2px;
        }

        .log-bullet {
          color: var(--accent-violet);
        }

        .log-process {
          color: var(--text-secondary);
        }

        .log-slack {
          color: #38bdf8;
        }

        .log-git {
          color: #c084fc;
        }

        .log-success {
          color: var(--accent-green);
          background: rgba(34, 197, 94, 0.06);
          border: 1px solid rgba(34, 197, 94, 0.15);
          padding: 0.5rem;
          border-radius: 6px;
        }

        .log-text {
          font-size: 0.8rem;
        }

        .console-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.65rem 1rem;
          background: rgba(15, 23, 42, 0.3);
          border-top: 1px solid var(--card-border);
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .footer-stat {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .footer-stat b {
          color: var(--accent-green);
        }
      `}</style>
    </section>
  );
}
