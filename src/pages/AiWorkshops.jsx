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
        description: 'Use AI confidently in everyday work.',
        icon: '/images/icons/workshop-ai-at-work.png',
        iconAlt: 'Robot with a briefcase',
      },
      {
        title: 'Microsoft 365 Copilot Chat',
        description: 'Turn prompts into useful work results.',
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
        description: 'Build and configure agents in Copilot Studio.',
        icon: '/images/icons/workshop-copilot-studio.png',
        iconAlt: 'Copilot Studio logo',
      },
      {
        title: 'GitHub Copilot-harness',
        description: 'Build and configure agents in Copilot Studio.',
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
        description: 'Set clear guardrails for secure, well-managed Copilot and AI use.',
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
