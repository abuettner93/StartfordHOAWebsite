type Props = { number: string; title: string; className?: string };

export default function SectionLabel({ number, title, className = '' }: Props) {
  return (
    <div className={`flex items-baseline gap-4 ${className}`}>
      <span className="font-mono text-xs tracking-widest opacity-50">{number}</span>
      <span className="editorial-rule flex-1 max-w-[80px]" />
      <span className="eyebrow">{title}</span>
    </div>
  );
}
