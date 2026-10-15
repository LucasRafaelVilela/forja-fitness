type Props = { className?: string; mono?: boolean };

export function Logo({ className = "", mono = false }: Props) {
  return (
    <span
      className={`h-display inline-flex items-baseline gap-1 text-[1.35rem] md:text-2xl ${className}`}
      aria-label="FORJA FITNESS"
    >
      <span className={mono ? "text-off" : "text-off"}>FORJA</span>
      <span
        aria-hidden="true"
        className="inline-block h-2 w-2 translate-y-[-2px] rounded-[1px] bg-lime"
      />
      <span className="text-off-dim text-sm font-semibold tracking-[0.22em] uppercase">
        Fitness
      </span>
    </span>
  );
}
