import { ProjectCard } from '../components/ProjectCard';
import { projects } from '../data/portfolio';
import { SectionTitle } from '../ui/SectionTitle';

const TITLE_ID = 'work-title';

export function WorkSection() {
  return (
    <section
      id="work"
      className="scroll-mt-20 px-6 py-20 sm:px-10 lg:px-16"
      aria-labelledby={TITLE_ID}
    >
      <SectionTitle
        id={TITLE_ID}
        number="01"
        eyebrow="Projects"
        title="Selected software projects."
      />
      <div className="mt-12 flex flex-col gap-14">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
