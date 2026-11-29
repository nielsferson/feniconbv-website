import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, ChevronUp } from 'lucide-react'
import PageHero from '../components/PageHero'
import usePageMeta from '../hooks/usePageMeta'
import { pageMeta } from '../content/pageMeta'

const levels = [
  {
    key: 'basics',
    label: 'BASICS',
    subtitle: 'For employees and teams.',
    workshops: [
      {
        title: 'AI at work',
        description: 'A hands-on introduction to using AI safely and effectively in daily tasks.',
        points: [
          "What AI can (and can't) do well",
          'Writing better prompts for everyday tasks',
          'Using AI responsibly with company data',
        ],
        icon: '/images/icons/workshop-ai-at-work.png',
        iconAlt: 'Robot with a briefcase',
      },
      {
        title: 'Microsoft 365 Copilot Chat',
        description: 'Learn to turn everyday prompts into useful, polished work results.',
        points: [
          'Prompting techniques for real work scenarios',
          'Using Copilot Chat across Word, Excel, Outlook and Teams',
          'Turning Copilot output into finished, usable work',
        ],
        icon: '/images/icons/workshop-copilot-chat.png',
        iconAlt: 'Microsoft Copilot logo',
      },
    ],
  },
  {
    key: 'advanced',
    label: 'ADVANCED',
    subtitle: 'Copilot Studio',
    detail: 'Standard harness · GitHub Copilot harness',
    workshops: [
      {
        title: 'Standard harness',
        description: "Build and configure your first agent using Copilot Studio's standard, low-code building experience.",
        points: [
          'Designing a Copilot Studio agent from scratch',
          'Connecting topics, triggers and actions',
          'Testing and publishing your first agent',
        ],
        icon: '/images/icons/workshop-copilot-studio.png',
        iconAlt: 'Copilot Studio logo',
      },
      {
        title: 'GitHub Copilot-harness',
        description: 'Build and configure advanced AI agents using the Microsoft Copilot harness in Copilot Studio.',
        points: [
          'Configuring advanced reasoning and multi-step orchestration',
          'Extending agents with skills, tools and code execution',
          'Building intelligent agents for complex business processes',
          'Understanding Copilot Credits, consumption and cost management',
        ],
        icon: '/images/icons/workshop-copilot-studio.png',
        iconAlt: 'Copilot Studio logo',
      },
    ],
  },
  {
    key: 'expert',
    label: 'EXPERT',
    subtitle: 'Copilot governance for IT professionals.',
    workshops: [
      {
        title: 'Copilot governance for IT professionals',
        description: 'Learn how to securely govern, manage and monitor Microsoft Copilot and AI agents across your organization.',
        points: [
          'Managing licensing, identities, permissions and data access',
          'Implementing security guardrails, DLP and sensitivity labels',
          'Establishing AI agent governance and lifecycle management',
          'Monitoring adoption, usage and Copilot Credits consumption',
        ],
        icon: '/images/icons/workshop-governance.png',
        iconAlt: 'Shield with people',
      },
    ],
  },
]

export default function AiWorkshops() {
  usePageMeta(pageMeta.aiWorkshops)
  const [openKey, setOpenKey] = useState('basics')

  return (
    <>
      <PageHero
        eyebrow="FENICON · LEARNING & ADOPTION"
        title={<>AI <span>Workshops</span></>}
        intro="Practical workshops for every stage of your AI journey."
        ctaLabel="Contact us for prices"
      />

      <section className="section">
        <div className="shell">
          <h2>Choose the right AI workshop for your needs.</h2>
          <p className="lead">Hands-on, role-relevant workshops that build knowledge, skills and confidence with Microsoft AI, Copilot and related solutions.</p>

          <div className="accordion">
            {levels.map(level => {
              const isOpen = openKey === level.key
              const panelId = `workshop-panel-${level.key}`
              const triggerId = `workshop-trigger-${level.key}`
              return (
                <div className="accordion-item" key={level.key}>
                  <h3 className="accordion-heading">
                    <button
                      type="button"
                      id={triggerId}
                      className="accordion-trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenKey(isOpen ? null : level.key)}
                    >
                      <span className="accordion-label">{level.label}</span>
                      <span className="accordion-sub">
                        <strong>{level.subtitle}</strong>
                        {level.detail && <span className="accordion-detail">{level.detail}</span>}
                      </span>
                      {isOpen ? <ChevronUp size={22} aria-hidden="true" /> : <ChevronDown size={22} aria-hidden="true" />}
                    </button>
                  </h3>
                  {isOpen && (
                    <div id={panelId} role="region" aria-labelledby={triggerId} className="accordion-panel">
                      <div className="workshop-grid">
                        {level.workshops.map(w => (
                          <article className="workshop-card" key={w.title}>
                            <img src={w.icon} alt={w.iconAlt} loading="lazy" />
                            <div>
                              <h4>{w.title}</h4>
                              <p>{w.description}</p>
                              {w.points && (
                                <ul className="workshop-points">
                                  {w.points.map(point => <li key={point}>{point}</li>)}
                                </ul>
                              )}
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="workshop-cta image-feature-dark">
        <div className="shell">
          <h2>Build practical AI skills in your team.</h2>
          <Link className="button button-light" to="/contact/">Discuss a workshop</Link>
        </div>
      </section>
    </>
  )
}
