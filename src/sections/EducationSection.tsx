import { MapPin } from 'lucide-react';
import { education, languages } from '../data/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionTitle } from '../ui/SectionTitle';

const TITLE_ID = 'education-title';

export function EducationSection() {
  return (
    <section
      id="education"
      className="scroll-mt-20 px-6 py-20 sm:px-10 lg:px-16"
      aria-labelledby={TITLE_ID}
    >
      <SectionTitle
        id={TITLE_ID}
        number="05"
        eyebrow="Education & Languages"
        title="Technical roots."
      />
      <div className="mt-12 flex flex-col gap-10">
        <Reveal>
          <article className="border-l-4 border-primary pl-6">
            <p className="font-mono text-xs tracking-[0.14em] text-primary uppercase">EDU / 01</p>
            <time className="mt-3 block font-mono text-xs text-base-content/60">
              {education.period}
            </time>
            <p className="mt-3 text-sm text-base-content/70">{education.institution}</p>
            <h3 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {education.degree}
            </h3>
            <p className="mt-3 flex items-center gap-2 font-mono text-xs text-base-content/60">
              <MapPin size={14} aria-hidden="true" /> {education.location}
            </p>
          </article>
        </Reveal>
        {languages.map((language, index) => (
          <Reveal key={language.name} delay={index * 0.06}>
            <article className="border-l-4 border-primary pl-6">
              <p className="font-mono text-xs tracking-[0.14em] text-primary uppercase">
                LANG / {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="mt-3 text-3xl font-semibold tracking-tight">{language.name}</h3>
              <p className="mt-2 text-base-content/70">{language.level}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
