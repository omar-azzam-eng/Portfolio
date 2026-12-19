import { ArrowDownRight, Download } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="grid min-w-0 scroll-mt-20 lg:h-dvh lg:max-h-dvh lg:grid-cols-2 lg:overflow-hidden"
      id="top"
      aria-labelledby="hero-title"
    >
      <div className="flex min-w-0 flex-col justify-between gap-12 px-6 py-12 sm:px-10 lg:px-12 lg:py-14">
        <motion.p
          className="font-mono text-xs tracking-[0.16em] text-primary uppercase"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
        >
          Omar Azzam / 2026
        </motion.p>

        <motion.h1
          id="hero-title"
          className="text-[clamp(2.75rem,9vh,5.25rem)] font-semibold leading-[1.02] tracking-tight text-balance"
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.05 }}
        >
          I build products
          <span className="mt-3 block text-primary">from UI to API.</span>
        </motion.h1>

        <p className="font-mono text-xs tracking-[0.14em] text-base-content/60 uppercase">
          Full-stack developer · AI engineering background
        </p>
      </div>

      <div className="flex min-w-0 flex-col justify-between gap-12 bg-primary px-6 py-12 text-primary-content sm:px-10 lg:px-12 lg:py-14">
        <p className="font-mono text-xs tracking-[0.16em] uppercase">Open for product work</p>

        <p className="max-w-md text-lg leading-relaxed sm:text-xl lg:text-[1.35rem]">
          React and Next.js interfaces, Node.js services, secure APIs, and reliable data flows —
          built to make software useful from end to end.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <a className="btn border-primary-content bg-primary-content text-primary" href="#work">
            Selected work <ArrowDownRight size={17} aria-hidden="true" />
          </a>
          <a
            className="btn btn-outline border-primary-content text-primary-content"
            href={`${import.meta.env.BASE_URL}omar-azzam-resume.pdf`}
            download
          >
            CV <Download size={16} aria-hidden="true" />
          </a>
          <a className="link text-primary-content" href="mailto:omar.azzam.eng@gmail.com">
            omar.azzam.eng@gmail.com
          </a>
        </div>
      </div>
    </section>
  );
}
