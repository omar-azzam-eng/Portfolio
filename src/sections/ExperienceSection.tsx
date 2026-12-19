import { ExperienceItem } from '../components/ExperienceItem';
import { experiences } from '../data/portfolio';
import { SectionTitle } from '../ui/SectionTitle';

const TITLE_ID = 'experience-title';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="scroll-mt-20 px-6 py-20 sm:px-10 lg:px-16"
      aria-labelledby={TITLE_ID}
    >
      <SectionTitle
        id={TITLE_ID}
        number="03"
        eyebrow="Experience"
        title="Built in real environments."
      />
      <div className="mt-12 flex flex-col gap-12" aria-label="Career history">
        {experiences.map((experience, index) => (
          <ExperienceItem
            key={`${experience.company}-${experience.role}`}
            experience={experience}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
