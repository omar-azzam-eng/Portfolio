import { Database, LayoutTemplate, Radio, ShieldCheck } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SectionTitle } from '../ui/SectionTitle';

const TITLE_ID = 'profile-title';

const IDENTITY_PILLARS = [
  {
    icon: LayoutTemplate,
    label: 'Frontend',
    text: 'Responsive interfaces with React, Next.js, HTML, CSS, and Tailwind CSS.',
  },
  {
    icon: ShieldCheck,
    label: 'Backend',
    text: 'REST APIs and application logic with Node.js, NestJS, and Express.js.',
  },
  {
    icon: Database,
    label: 'Data',
    text: 'Database design with PostgreSQL and TypeORM, plus MongoDB experience.',
  },
  {
    icon: Radio,
    label: 'Integration',
    text: 'Authentication, API integration, and real-time features with WebSockets.',
  },
] as const;

export function ProfileSection() {
  return (
    <section id="profile" className="section profile-section" aria-labelledby={TITLE_ID}>
      <div className="identity-title-wrap">
        <SectionTitle
          id={TITLE_ID}
          number="02"
          eyebrow="Full-Stack Profile"
          title="Across the entire product."
        />
      </div>

      <div className="profile-layout">
        <Reveal className="statement">
          <p>
            Full-stack developer with <strong>2+ years</strong> of hands-on software development
            experience.
          </p>
        </Reveal>
        <Reveal className="profile-copy" delay={0.08}>
          <p>
            Skilled in JavaScript, TypeScript, React, Next.js, Node.js, and NestJS, with experience
            in REST APIs, database design, authentication, and real-time features.
          </p>
          <p>
            Focused on efficient, maintainable, user-focused software that connects a clear
            interface with dependable application services.
          </p>
        </Reveal>
      </div>

      <div className="identity-pillars" aria-label="Full-stack development focus areas">
        {IDENTITY_PILLARS.map(({ icon: Icon, label, text }, index) => (
          <Reveal key={label} className="identity-pillar" delay={index * 0.045}>
            <div className="identity-pillar-icon" aria-hidden="true">
              <Icon size={18} />
            </div>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{label}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
