import { ArrowUpRight } from "lucide-react";
import { MODALITIES } from "../data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Modalities() {
  return (
    <section id="modalidades" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Modalidades"
              title="Três frentes, uma linha de trabalho."
              description="Treino organizado em frentes complementares. Você começa por uma e vai ganhando a próxima quando o corpo pede. Sem pular etapas."
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-off-dim text-sm">
              <span className="text-off font-semibold">Como funciona:</span>{" "}
              cada modalidade tem padrões próprios, mas conversa com as outras.
              A programação combina blocos de acordo com o seu plano e o seu
              histórico atual.
            </p>
          </div>
        </div>

        <ul className="mt-14 grid gap-5 md:gap-6 lg:grid-cols-3">
          {MODALITIES.map((m, i) => {
            const Icon = m.icon;
            return (
              <Reveal
                as="li"
                delay={i * 0.08}
                key={m.id}
                className="group border-graphite-500/70 bg-graphite relative flex flex-col overflow-hidden rounded-sm border transition-colors hover:border-off-dim/40"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={m.image}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
                    width={1200}
                    height={900}
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/40 to-transparent" />
                  <span className="border-off/20 bg-ink/60 text-off absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[10px] tracking-[0.2em] uppercase backdrop-blur">
                    <Icon size={12} className="text-lime" />
                    {m.tag}
                  </span>
                </div>
                <div className="relative flex flex-1 flex-col gap-4 p-6 md:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="h-display text-off text-3xl md:text-4xl">
                      {m.name}
                    </h3>
                    <span className="h-display text-mute text-sm">
                      0{MODALITIES.indexOf(m) + 1}
                    </span>
                  </div>
                  <p className="text-off-dim text-sm leading-relaxed">
                    {m.description}
                  </p>
                  <a
                    href="#planos"
                    className="text-lime group/link mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-semibold"
                  >
                    Ver planos
                    <ArrowUpRight
                      size={14}
                      strokeWidth={2.5}
                      className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
