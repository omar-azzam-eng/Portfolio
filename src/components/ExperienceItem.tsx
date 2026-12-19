import { motion, useReducedMotion } from 'framer-motion';
import { VIEWPORT_ONCE } from '../constants/motion';
import type { Experience } from '../types/portfolio';

interface ExperienceItemProps {
  readonly experience: Experience;
  readonly index: number;
}

export function ExperienceItem({ experience, index }: ExperienceItemProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      className="border-l-4 border-primary pl-6"
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ delay: reduceMotion ? 0 : index * 0.08 }}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="font-mono text-xs tracking-[0.14em] text-primary uppercase">
          {experience.company}
        </p>
        <time className="font-mono text-xs text-base-content/60">{experience.period}</time>
      </div>
      <h3 className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
        {experience.role}
      </h3>
      <p className="mt-2 font-mono text-xs text-base-content/60">{experience.location}</p>
      <ul className="mt-5 flex max-w-3xl flex-col gap-3">
        {experience.points.map((point) => (
          <li
            key={point}
            className="border-l-2 border-primary/70 pl-3 leading-relaxed text-base-content/80"
          >
            {point}
          </li>
        ))}
      </ul>
      {experience.certificate ? (
        <a
          className="link mt-6 inline-flex font-semibold text-primary"
          href={experience.certificate.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View ${experience.certificate.title}`}
        >
          View Teaching Certificate ↗
        </a>
      ) : null}
    </motion.article>
  );
}
