interface SectionTitleProps {
  readonly number: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly id: string;
}

export function SectionTitle({ number, eyebrow, title, id }: SectionTitleProps) {
  return (
    <header>
      <p className="font-mono text-xs tracking-[0.16em] text-primary uppercase">
        <span aria-hidden="true">{number}</span> {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl"
      >
        {title}
      </h2>
    </header>
  );
}
