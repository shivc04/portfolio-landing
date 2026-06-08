import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const experience = [
  {
    role: 'Senior DevSecOps Engineer',
    company: 'Freelance · Consulting',
    period: '2023 — present',
    bullets: [
      'Designed and shipped CI/CD pipelines cutting deployment lead-time by 70 %.',
      'Architected zero-trust infrastructure for three enterprise clients on AWS & GCP.',
      'Built AI-powered incident-response agents using Claude API + LangGraph.',
    ],
  },
  {
    role: 'Platform Engineer',
    company: 'Scale-up, Brussels',
    period: '2021 — 2023',
    bullets: [
      'Migrated 40-service monolith to Kubernetes (GKE) with zero downtime.',
      'Adopted GitOps via ArgoCD — deployment failures dropped 85 %.',
      'Implemented SLSA Level 3 SBOM pipeline satisfying EU Cyber Resilience Act.',
    ],
  },
  {
    role: 'DevOps Engineer',
    company: 'Agency, Pune',
    period: '2019 — 2021',
    bullets: [
      'Replaced manual deployments with GitHub Actions across 12 product teams.',
      'Established Prometheus / Grafana / Loki observability stack from scratch.',
      'Automated cloud provisioning with Terraform — infra review time ↓ 60 %.',
    ],
  },
];

const skills: [string, string[]][] = [
  ['CI / CD',        ['GitHub Actions', 'ArgoCD', 'Tekton', 'Flux', 'GitLab CI']],
  ['Cloud',          ['AWS', 'GCP', 'Azure']],
  ['IaC',            ['Terraform', 'Pulumi', 'Crossplane', 'Ansible']],
  ['Security',       ['Falco', 'Trivy', 'Vault', 'OPA', 'SPIFFE / SPIRE']],
  ['Containers',     ['Kubernetes', 'Helm', 'Docker', 'containerd']],
  ['Observability',  ['Prometheus', 'Grafana', 'Loki', 'OpenTelemetry']],
  ['AI / Agents',    ['Claude API', 'LangGraph', 'n8n', 'Python', 'Go']],
];

const certs = [
  'Certified Kubernetes Administrator (CKA)',
  'AWS Solutions Architect – Professional',
  'HashiCorp Terraform Associate',
];

interface Props { isOpen: boolean; onClose: () => void; }

export default function Resume({ isOpen, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[90]"
            style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.aside
            key="panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 38 }}
            className="fixed top-0 right-0 bottom-0 z-[91] overflow-y-auto"
            style={{
              width: 'min(680px, 100vw)',
              backgroundColor: 'hsl(0 0% 6%)',
              borderLeft: '1px solid hsl(0 0% 12%)',
            }}
          >
            {/* Header bar */}
            <div
              className="sticky top-0 z-10 flex items-center justify-between px-8 py-5 border-b"
              style={{ backgroundColor: 'hsl(0 0% 6%)', borderColor: 'hsl(0 0% 10%)' }}
            >
              <span
                className="text-xs uppercase tracking-[0.3em]"
                style={{ color: 'hsl(0 0% 40%)' }}
              >
                Résumé
              </span>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200"
                style={{ backgroundColor: 'hsl(0 0% 10%)', color: 'hsl(0 0% 60%)' }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'hsl(0 0% 15%)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'hsl(0 0% 10%)')}
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="px-8 py-10">

              {/* Identity */}
              <div className="mb-10 pb-10 border-b" style={{ borderColor: 'hsl(0 0% 10%)' }}>
                <h1
                  className="mb-1"
                  style={{
                    fontFamily: "'Instrument Serif', serif",
                    fontStyle: 'italic',
                    fontSize: '2rem',
                    color: 'hsl(0 0% 96%)',
                  }}
                >
                  Shivam Chourey
                </h1>
                <p className="text-sm mb-4" style={{ color: '#89AACC' }}>
                  DevSecOps Engineer · Platform Architect · AI Automation
                </p>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs" style={{ color: 'hsl(0 0% 45%)' }}>
                  <span>📍 Brussels, Belgium</span>
                  <a href="mailto:choureyshivam@gmail.com" className="hover:text-white transition-colors">
                    choureyshivam@gmail.com
                  </a>
                  <a href="#" className="hover:text-white transition-colors">linkedin.com/in/shivamchourey</a>
                  <a href="#" className="hover:text-white transition-colors">github.com/shivamchourey</a>
                </div>
              </div>

              {/* Experience */}
              <Section label="Experience">
                {experience.map((e, i) => (
                  <div key={i} className="mb-8 last:mb-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <p className="text-sm font-medium" style={{ color: 'hsl(0 0% 92%)' }}>{e.role}</p>
                        <p className="text-xs mt-0.5" style={{ color: 'hsl(0 0% 45%)' }}>{e.company}</p>
                      </div>
                      <span className="text-xs whitespace-nowrap mt-0.5" style={{ color: 'hsl(0 0% 35%)' }}>
                        {e.period}
                      </span>
                    </div>
                    <ul className="space-y-1.5">
                      {e.bullets.map((b, j) => (
                        <li key={j} className="flex gap-2 text-xs leading-relaxed" style={{ color: 'hsl(0 0% 55%)' }}>
                          <span style={{ color: '#89AACC', marginTop: 1 }}>›</span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </Section>

              {/* Skills */}
              <Section label="Skills">
                <div className="space-y-3">
                  {skills.map(([cat, items]) => (
                    <div key={cat} className="flex gap-3 items-start">
                      <span
                        className="text-xs w-28 shrink-0 pt-0.5"
                        style={{ color: 'hsl(0 0% 40%)' }}
                      >
                        {cat}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {items.map(item => (
                          <span
                            key={item}
                            className="text-xs px-2.5 py-1 rounded-full border"
                            style={{
                              borderColor: 'hsl(0 0% 14%)',
                              color: 'hsl(0 0% 70%)',
                              backgroundColor: 'rgba(255,255,255,0.03)',
                            }}
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Section>

              {/* Certifications */}
              <Section label="Certifications">
                <ul className="space-y-2">
                  {certs.map(c => (
                    <li key={c} className="flex gap-2 text-xs" style={{ color: 'hsl(0 0% 55%)' }}>
                      <span style={{ color: '#5ccfae' }}>✓</span> {c}
                    </li>
                  ))}
                </ul>
              </Section>

              {/* Education */}
              <Section label="Education">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-medium" style={{ color: 'hsl(0 0% 92%)' }}>
                      B.Tech, Computer Science &amp; Engineering
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: 'hsl(0 0% 45%)' }}>
                      RGPV University, India
                    </p>
                  </div>
                  <span className="text-xs whitespace-nowrap mt-0.5" style={{ color: 'hsl(0 0% 35%)' }}>
                    2015 — 2019
                  </span>
                </div>
              </Section>

              {/* Download */}
              <div className="mt-10 pt-8 border-t" style={{ borderColor: 'hsl(0 0% 10%)' }}>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-xs px-5 py-3 rounded-full border transition-all duration-200"
                  style={{ borderColor: 'hsl(0 0% 15%)', color: 'hsl(0 0% 70%)' }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#89AACC';
                    e.currentTarget.style.color = '#89AACC';
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'hsl(0 0% 15%)';
                    e.currentTarget.style.color = 'hsl(0 0% 70%)';
                  }}
                >
                  ↓ Download PDF
                </a>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mb-10 pb-10 border-b last:border-0" style={{ borderColor: 'hsl(0 0% 10%)' }}>
      <p
        className="text-xs uppercase tracking-[0.25em] mb-5"
        style={{ color: 'hsl(0 0% 35%)' }}
      >
        {label}
      </p>
      {children}
    </div>
  );
}
