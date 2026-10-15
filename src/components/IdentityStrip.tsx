import { IDENTITY_WORDS } from "../data";

export function IdentityStrip() {
  const words = [...IDENTITY_WORDS, ...IDENTITY_WORDS];
  return (
    <section
      aria-hidden="true"
      className="border-graphite-500/70 bg-graphite relative overflow-hidden border-y py-6"
    >
      <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
        {words.map((w, i) => (
          <span
            key={`${w}-${i}`}
            className="h-display text-off/80 flex items-center gap-10 text-5xl md:text-6xl"
          >
            {w}
            <span className="bg-lime inline-block h-2 w-2 rounded-[1px]" />
          </span>
        ))}
      </div>
    </section>
  );
}
