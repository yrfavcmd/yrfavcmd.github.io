// Numbered heading used at the top of every home section.
export default function SectionHead({ index, label, title, sub }: { index: string; label: string; title: string; sub?: string }) {
  return (
    <header className="section_head reveal">
      <p className="mono eyebrow">
        <span>{index}</span> / {label}
      </p>
      <h2>{title}</h2>
      {sub && <p className="section_sub">{sub}</p>}
    </header>
  );
}
