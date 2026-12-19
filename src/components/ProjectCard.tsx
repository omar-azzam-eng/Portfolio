import { motion, useReducedMotion } from 'framer-motion';
import { VIEWPORT_ONCE } from '../constants/motion';
import type { Project } from '../types/portfolio';

interface ProjectCardProps {
  readonly project: Project;
  readonly index: number;
}

function ProjectMetricHighlight({ metric }: { readonly metric: NonNullable<Project['metric']> }) {
  return (
    <div
      className="mt-2 min-w-0 border-l-4 border-primary pl-5"
      role="group"
      aria-label={`Validation metric: ${metric.value} ${metric.label}`}
    >
      <span className="font-mono text-xs tracking-[0.14em] text-base-content/60 uppercase">
        Validation
      </span>
      <strong className="mt-2 block text-5xl font-semibold tracking-tight text-balance text-primary">
        {metric.value}
      </strong>
      <small className="mt-2 block font-mono text-xs tracking-[0.12em] text-base-content/60 uppercase">
        {metric.label}
      </small>
    </div>
  );
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  const reduceMotion = useReducedMotion();
  const shift = index % 2 === 0 ? 'lg:pr-[14%]' : 'lg:pl-[14%]';

  return (
    <motion.article
      className={`min-w-0 ${shift}`}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.5, delay: reduceMotion ? 0 : Math.min(index * 0.04, 0.12) }}
    >
      <div className="grid min-w-0 lg:grid-cols-[5.5rem_minmax(0,1fr)]">
        <div className="flex items-start bg-primary px-4 py-5 font-mono text-3xl text-primary-content lg:justify-center">
          {project.index}
        </div>
        <div className="card card-border min-w-0 bg-base-200">
          <div className="card-body min-w-0 gap-6">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-[0.12em] text-base-content/60 uppercase">
              <span className="text-primary">{project.type}</span>
              <time>{project.period}</time>
            </div>
            <h3 className="card-title text-3xl tracking-tight text-balance sm:text-4xl">
              {project.title}
            </h3>

            <div className="flex min-w-0 flex-col gap-6">
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-primary uppercase">
                  Project brief
                </p>
                <p className="mt-3 leading-relaxed text-base-content/80">{project.description}</p>
              </div>
              <div>
                <p className="font-mono text-xs tracking-[0.14em] text-primary uppercase">
                  Engineering notes
                </p>
                <ul className="mt-3 flex flex-col gap-3">
                  {project.points.map((point) => (
                    <li key={point} className="border-l-2 border-primary pl-3 text-base-content/80">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
              {project.metric ? <ProjectMetricHighlight metric={project.metric} /> : null}
            </div>

            <div>
              <p className="font-mono text-xs tracking-[0.14em] text-primary uppercase">Stack</p>
              <ul
                className="mt-3 flex flex-wrap gap-2"
                aria-label={`${project.title} technologies`}
              >
                {project.stack.map((technology) => (
                  <li key={technology}>
                    <span className="badge badge-outline">{technology}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
