import { Reveal } from "./Reveal";

export function SectionHeader({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <Reveal className="mb-12 grid gap-6 md:mb-16 md:grid-cols-12">
      <p className="text-label text-muted md:col-span-3 md:pt-3">
        <span className="text-accent-ink">{index}</span> / {label}
      </p>
      <div className="md:col-span-9">
        <h2 className="text-section">{title}</h2>
        {intro ? <p className="mt-5 max-w-2xl text-lg text-muted">{intro}</p> : null}
      </div>
    </Reveal>
  );
}
