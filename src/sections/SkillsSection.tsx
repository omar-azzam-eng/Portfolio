import { skillGroups } from '../data/portfolio';
import { SectionTitle } from '../ui/SectionTitle';

const TITLE_ID = 'skills-title';

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 px-6 py-20 sm:px-10 lg:px-16"
      aria-labelledby={TITLE_ID}
    >
      <SectionTitle
        id={TITLE_ID}
        number="04"
        eyebrow="Technology Stack"
        title="Tools across the stack."
      />
      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        {skillGroups.map((group, index) => (
          <article key={group.title}>
            <p className="font-mono text-xs tracking-[0.14em] text-primary">
              {String(index + 1).padStart(2, '0')}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">{group.title}</h3>
            <p className="mt-2 max-w-prose text-base-content/70">{group.description}</p>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
              {group.skills.map((skill) => (
                <li key={skill}>
                  <span className="badge badge-outline">{skill}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
