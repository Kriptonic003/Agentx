import { useState } from 'react';
import { Check } from 'lucide-react';

const PLANS = [
  {
    name: 'Starter',
    subtitle: 'Best for individuals and automation hobbyists.',
    priceMonthly: 19,
    priceYearly: 15,
    features: [
      'Up to 3 active AI agents',
      'Standard Slack & GitHub tools',
      '1,000 runs per month included',
      '50MB knowledge base limit',
      'Community Slack support'
    ],
    cta: 'Start free trial',
    popular: false
  },
  {
    name: 'Team',
    subtitle: 'For growing teams automating collaborative work.',
    priceMonthly: 79,
    priceYearly: 63,
    features: [
      'Unlimited active AI agents',
      'All integrations (Notion, Jira, etc.)',
      '15,000 runs per month included',
      '2GB knowledge base limit',
      'Priority email & Slack support',
      'Custom LLM connection capability'
    ],
    cta: 'Start free trial',
    popular: true
  },
  {
    name: 'Enterprise',
    subtitle: 'For organizations needing custom integrations & scale.',
    priceMonthly: 'Custom',
    priceYearly: 'Custom',
    features: [
      'Custom SLA & dedicated nodes',
      'Unlimited runs & infinite storage',
      'Dedicated agent engineers setup',
      'SSO/SAML, custom security guards',
      '24/7 dedicated support phone line'
    ],
    cta: 'Contact sales',
    popular: false
  }
];

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="pricing" className="section pricing-section">
      <div className="container">
        
        <div className="section-header">
          <span className="section-badge">Pricing Plans</span>
          <h2 className="section-title">Scale automation as you grow</h2>
          <p className="section-subtitle">
            Get started for free, then upgrade to scale your operations. No hidden fees.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="toggle-wrapper">
            <span className={`toggle-label ${billingCycle === 'monthly' ? 'active' : ''}`}>
              Monthly
            </span>
            <button 
              className="toggle-button"
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
              aria-label="Toggle billing cycle"
            >
              <span className={`toggle-knob ${billingCycle === 'yearly' ? 'yearly-active' : ''}`}></span>
            </button>
            <span className={`toggle-label ${billingCycle === 'yearly' ? 'active' : ''}`}>
              Yearly <span className="discount-tag">Save 20%</span>
            </span>
          </div>
        </div>

        <div className="pricing-grid">
          {PLANS.map((plan, index) => {
            const isCustom = typeof plan.priceMonthly === 'string';
            const price = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceYearly;
            
            return (
              <div 
                key={index} 
                className={`card pricing-card ${plan.popular ? 'pricing-card-popular' : ''}`}
              >
                {plan.popular && (
                  <div className="popular-badge">
                    <span>Most Popular</span>
                  </div>
                )}
                
                <div className="plan-header">
                  <h3 className="plan-name">{plan.name}</h3>
                  <p className="plan-subtitle">{plan.subtitle}</p>
                </div>

                <div className="plan-price-box">
                  {isCustom ? (
                    <span className="plan-price-text">{price}</span>
                  ) : (
                    <>
                      <span className="plan-currency">$</span>
                      <span className="plan-price-num">{price}</span>
                      <span className="plan-period">/mo</span>
                    </>
                  )}
                  {!isCustom && billingCycle === 'yearly' && (
                    <div className="yearly-bill-note">Billed annually</div>
                  )}
                </div>

                <div className="plan-cta-box">
                  <a 
                    href="#pricing" 
                    className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'} w-full`}
                  >
                    {plan.cta}
                  </a>
                  <span className="trust-note">No credit card required</span>
                </div>

                <div className="plan-divider"></div>

                <ul className="plan-features">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="feature-item">
                      <Check size={16} className="feature-item-icon" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        .pricing-section {
          background-color: var(--bg-primary);
          position: relative;
        }

        .toggle-wrapper {
          display: inline-flex;
          align-items: center;
          gap: 1rem;
          margin-top: 2rem;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--card-border);
          padding: 0.5rem 1rem;
          border-radius: 9999px;
        }

        .toggle-label {
          font-size: 0.9rem;
          font-weight: 500;
          color: var(--text-secondary);
          transition: color 0.2s ease;
        }

        .toggle-label.active {
          color: var(--text-primary);
        }

        .discount-tag {
          font-size: 0.75rem;
          background: rgba(34, 197, 94, 0.1);
          color: var(--accent-green);
          border: 1px solid rgba(34, 197, 94, 0.2);
          padding: 0.15rem 0.45rem;
          border-radius: 9999px;
          margin-left: 0.25rem;
          font-weight: 600;
        }

        .toggle-button {
          position: relative;
          width: 3rem;
          height: 1.6rem;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid var(--card-border);
          border-radius: 9999px;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .toggle-knob {
          position: absolute;
          top: 2px;
          left: 2px;
          width: 1.25rem;
          height: 1.25rem;
          background: var(--text-primary);
          border-radius: 50%;
          transition: transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .toggle-knob.yearly-active {
          transform: translateX(1.4rem);
          background: var(--accent-indigo);
        }

        .pricing-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
          align-items: stretch;
          margin-top: 4rem;
        }

        @media (min-width: 1024px) {
          .pricing-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        .pricing-card {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          text-align: left;
          background: rgba(3, 7, 18, 0.4);
          padding: 2.5rem 2rem;
        }

        .pricing-card-popular {
          border-color: var(--accent-indigo);
          background: linear-gradient(180deg, rgba(99, 102, 241, 0.05) 0%, rgba(3, 7, 18, 0.6) 100%);
          box-shadow: var(--glow-shadow);
        }

        @media (min-width: 1024px) {
          .pricing-card-popular {
            transform: scale(1.03);
          }
          .pricing-card-popular:hover {
            transform: scale(1.03) translateY(-4px);
          }
        }

        .popular-badge {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translate(-50%, -50%);
          background: linear-gradient(135deg, var(--accent-indigo) 0%, var(--accent-violet) 100%);
          color: white;
          padding: 0.35rem 1rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          box-shadow: 0 4px 10px rgba(99, 102, 241, 0.3);
        }

        .plan-header {
          margin-bottom: 1.5rem;
        }

        .plan-name {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .plan-subtitle {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        .plan-price-box {
          display: flex;
          align-items: baseline;
          margin-bottom: 2rem;
          height: 3.5rem;
        }

        .plan-currency {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-right: 0.15rem;
          align-self: flex-start;
          margin-top: 0.25rem;
        }

        .plan-price-num {
          font-size: 3rem;
          font-weight: 800;
          font-family: var(--font-heading);
          color: var(--text-primary);
          line-height: 1;
        }

        .plan-price-text {
          font-size: 2.25rem;
          font-weight: 800;
          font-family: var(--font-heading);
          color: var(--text-primary);
        }

        .plan-period {
          font-size: 0.9rem;
          color: var(--text-secondary);
          margin-left: 0.25rem;
        }

        .yearly-bill-note {
          font-size: 0.75rem;
          color: var(--accent-green);
          font-weight: 600;
          margin-left: 0.75rem;
          border: 1px solid rgba(34, 197, 94, 0.2);
          background: rgba(34, 197, 94, 0.05);
          padding: 0.1rem 0.35rem;
          border-radius: 4px;
        }

        .plan-cta-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }

        .trust-note {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .plan-divider {
          height: 1px;
          background: var(--card-border);
          margin-bottom: 2rem;
        }

        .plan-features {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.875rem;
          flex: 1;
        }

        .feature-item {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.9rem;
          color: var(--text-secondary);
        }

        .feature-item-icon {
          color: var(--accent-indigo);
          margin-top: 2px;
          flex-shrink: 0;
        }

        .pricing-card-popular .feature-item-icon {
          color: var(--accent-indigo);
        }
      `}</style>
    </section>
  );
}
