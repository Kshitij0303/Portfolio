import { Reveal } from "./Reveal";

export function SectionHeader({ id, title, intro }: { id: string; title: string; intro?: React.ReactNode }) {
  return (
    <Reveal className="mb-12 max-w-2xl md:mb-14">
      <h2 id={id} className="text-section">
        {title}
      </h2>
      {intro ? <p className="mt-4 text-lg text-muted">{intro}</p> : null}
    </Reveal>
  );
}
