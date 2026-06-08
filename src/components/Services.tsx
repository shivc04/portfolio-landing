import { useEffect, useRef, useState } from 'react';

const services = [
  {
    num: '01',
    title: 'CI/CD Pipeline Engineering',
    sub: 'Ship faster, break nothing.',
    body: 'Design and build fully automated delivery pipelines — from commit to production. GitOps workflows, blue/green deployments, canary releases, and rollback strategies built to scale.',
    tags: ['GitHub Actions', 'ArgoCD', 'Tekton', 'Helm'],
    accent: '#89AACC',
  },
  {
    num: '02',
    title: 'Agentic AI Automation',
    sub: 'Let machines do the toil.',
    body: 'AI agents that monitor, triage, and self-heal your infrastructure. LLM-powered runbooks, automated incident response, and intelligent code review bots wired into your existing stack.',
    tags: ['Claude API', 'LangGraph', 'n8n', 'Slack/PagerDuty'],
    accent: '#a08cff',
  },
  {
    num: '03',
    title: 'Cloud Infrastructure',
    sub: 'Infra as immutable truth.',
    body: 'Multi-cloud architectures on AWS, GCP, and Azure. Everything declared in Terraform, drift-detected by policy-as-code, and observed with OpenTelemetry from day one.',
    tags: ['Terraform', 'Kubernetes', 'Crossplane', 'OPA'],
    accent: '#5ccfae',
  },
  {
    num: '04',
    title: 'Security Hardening',
    sub: 'Shift left, stay right.',
    body: 'Zero-trust networking, SBOM generation, container signing, secret scanning, and SAST/DAST woven into every pipeline so security is a default, not an afterthought.',
    tags: ['Falco', 'Trivy', 'Vault', 'SPIFFE/SPIRE'],
    accent: '#f0a060',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const { top } = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Section spans 4 * 2vh scrollable height; map to 0–3 index
      const progress = Math.max(0, -top / (el.offsetHeight - vh));
      setActive(Math.min(3, Math.floor(progress * 4)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const svc = services[active];

  return (
    <section
      ref={sectionRef}
      style={{ minHeight: '400vh' }}
      className="relative"
    >
      {/* Sticky viewport panel */}
      <div className="sticky top-0 h-screen flex items-center overflow-hidden">
        <div className="w-full max-w-[1200px] mx-auto px-6 md:px-10 lg:px-16">
          <div className="max-w-[50%]">

            {/* Section label */}
            <div className="flex items-center gap-3 mb-10">
              <div className="w-8 h-px" style={{ backgroundColor: 'hsl(0 0% 15%)' }} />
              <span className="text-xs uppercase tracking-[0.3em]" style={{ color: 'hsl(0 0% 40%)' }}>
                What I build
              </span>
            </div>

            {/* Step dots */}
            <div className="flex gap-2 mb-8">
              {services.map((s, i) => (
                <div
                  key={i}
                  className="transition-all duration-500 rounded-full"
                  style={{
                    width:  i === active ? 24 : 6,
                    height: 6,
                    backgroundColor: i === active ? svc.accent : 'hsl(0 0% 18%)',
                  }}
                />
              ))}
            </div>

            {/* Number */}
            <span
              className="text-xs tracking-[0.3em] mb-4 block transition-all duration-500"
              style={{ color: svc.accent }}
            >
              {svc.num} / 04
            </span>

            {/* Title */}
            <h2
              key={svc.num + '-title'}
              className="text-4xl md:text-5xl tracking-tight mb-3 animate-role-fade-in"
              style={{ color: 'hsl(0 0% 96%)' }}
            >
              {svc.title}
            </h2>

            {/* Subtitle */}
            <p
              key={svc.num + '-sub'}
              className="text-lg mb-5 animate-role-fade-in"
              style={{
                fontFamily: "'Instrument Serif', serif",
                fontStyle: 'italic',
                color: svc.accent,
              }}
            >
              {svc.sub}
            </p>

            {/* Body */}
            <p
              key={svc.num + '-body'}
              className="text-sm md:text-base leading-relaxed max-w-sm mb-8 animate-role-fade-in"
              style={{ color: 'hsl(0 0% 50%)' }}
            >
              {svc.body}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {svc.tags.map(tag => (
                <span
                  key={tag}
                  className="text-xs px-3 py-1.5 rounded-full border"
                  style={{
                    borderColor: 'hsl(0 0% 15%)',
                    color: 'hsl(0 0% 55%)',
                    backgroundColor: 'rgba(255,255,255,0.03)',
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
