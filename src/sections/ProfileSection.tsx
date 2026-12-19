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
    <section
      id="profile"
      className="scroll-mt-20 px-6 py-20 sm:px-10 lg:px-16"
      aria-labelledby={TITLE_ID}
    >
      <SectionTitle
        id={TITLE_ID}
        number="02"
        eyebrow="Full-Stack Profile"
        title="Across the entire product."
      />

      <Reveal className="mt-10 bg-base-200 p-8 sm:p-12">
        <p className="max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
          Full-stack developer with <span className="text-primary">2+ years</span> of hands-on
          software development experience building scalable and secure applications.
        </p>
        <div className="mt-8 grid gap-6 text-base leading-relaxed text-base-content/75 lg:grid-cols-2">
          <p>
            Skilled in JavaScript, TypeScript, React.js, Next.js, Node.js, and NestJS, with
            experience in RESTful APIs, database design, authentication, and real-time application
            features.
          </p>
          <p>
            Focused on developing efficient, maintainable, and user-focused software solutions.
          </p>
        </div>
      </Reveal>

      <div
        className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
        aria-label="Full-stack development focus areas"
      >
        {IDENTITY_PILLARS.map(({ icon: Icon, label, text }, index) => (
          <Reveal key={label} delay={index * 0.045}>
            <article className="card card-border h-full bg-base-200">
              <div className="card-body">
                <div className="flex items-center justify-between">
                  <Icon size={18} aria-hidden="true" />
                  <span className="font-mono text-xs text-primary">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="card-title mt-4 text-xl">{label}</h3>
                <p className="text-base-content/70">{text}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
