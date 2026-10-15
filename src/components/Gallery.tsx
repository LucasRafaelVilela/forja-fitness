import { GALLERY } from "../data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Gallery() {
  return (
    <section
      id="galeria"
      className="bg-graphite border-graphite-500/60 relative border-y py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <SectionHeading
          eyebrow="Galeria"
          title="A linguagem visual da marca."
          description="Fotografia esportiva editorial, sob a licença Unsplash. As imagens não representam uma academia real."
        />

        <div className="mt-14 grid grid-cols-6 gap-3 md:gap-4">
          {GALLERY.map((g, i) => {
            const spanClass =
              g.span === "tall"
                ? "col-span-6 sm:col-span-3 lg:col-span-2 row-span-2 aspect-[3/4]"
                : g.span === "wide"
                  ? "col-span-6 lg:col-span-4 aspect-[16/9]"
                  : "col-span-3 lg:col-span-2 aspect-[4/5] lg:aspect-square";
            return (
              <Reveal
                as="div"
                delay={i * 0.05}
                key={g.src}
                className={`group relative overflow-hidden rounded-sm bg-ink ${spanClass}`}
              >
                <img
                  src={g.src}
                  alt={g.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent" />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
