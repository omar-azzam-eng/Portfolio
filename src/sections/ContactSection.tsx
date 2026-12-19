import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';

const LINKS = [
  {
    href: 'mailto:omar.azzam.eng@gmail.com',
    label: 'omar.azzam.eng@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    href: 'tel:+963959984200',
    label: '+963 959 984 200',
    icon: Phone,
    external: false,
  },
  {
    href: 'https://github.com/omar-azzam-eng',
    label: 'Github',
    icon: FaGithub,
    external: true,
  },
  {
    href: 'https://www.linkedin.com/in/omar-azzam-83824536b/',
    label: 'LinkedIn',
    icon: FaLinkedin,
    external: true,
  },
  {
    href: 'https://www.instagram.com/omar.azzam.eng/',
    label: 'Instagram',
    icon: FaInstagram,
    external: true,
  },
] as const;

export function ContactSection() {
  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-primary px-6 py-16 text-primary-content sm:px-10 lg:px-16"
      aria-labelledby="contact-title"
    >
      <div className="w-full max-w-none">
        <p className="font-mono text-xs tracking-[0.16em] uppercase">06 / Open connection</p>
        <h2
          id="contact-title"
          className="mt-4 text-[clamp(2.25rem,5vw,3.5rem)] font-semibold leading-[1.05] tracking-tight text-balance"
        >
          Have a product
          <br />
          to build?
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed">
          Let’s connect about user-facing applications, APIs, and the work that brings them
          together.
        </p>
        <nav className="mt-10 flex w-full flex-col" aria-label="Contact links">
          {LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                className="flex items-center gap-3 border-b border-primary-content/25 py-4 text-base"
                href={item.href}
                {...(item.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="grow">{item.label}</span>
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            );
          })}
        </nav>
        <div className="mt-12 flex w-full flex-wrap items-center justify-between gap-4 font-mono text-xs tracking-[0.08em] uppercase">
          <span>Omar Azzam © {new Date().getFullYear()}</span>
          <a href="#top" className="inline-flex items-center gap-1">
            Back to top <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
