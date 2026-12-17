import { Reveal } from "./Reveal";

type Props = {
  index: string;
  label: string;
  title: string;
  lead?: string;
  id?: string;
};

// Editorial section opener: mono index + label on a hairline, then a display heading.
export function SectionHeader({ index, label, title, lead, id }: Props) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="flex items-center gap-3 border-t border-line pt-5">
        <span className="label-mono text-accent">{index}</span>
        <span className="label-mono uppercase tracking-[0.08em]">{label}</span>
      </div>
      <div className="mt-6 grid gap-5 md:grid-cols-12 md:items-end">
        <h2 id={id} className="display text-[2rem] leading-[1.08] sm:text-[2.5rem] md:col-span-7 md:text-5xl">
          {title}
        </h2>
        {lead ? <p className="max-w-md text-[0.975rem] leading-relaxed text-ink-2 md:col-span-5 md:justify-self-end">{lead}</p> : null}
      </div>
    </Reveal>
  );
}
