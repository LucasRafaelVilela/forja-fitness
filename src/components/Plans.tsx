import { Check, ArrowRight } from "lucide-react";
import { PLANS } from "../data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Plans() {
  return (
    <section id="planos" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Planos"
              title="Escolha o ritmo. A gente ajusta o resto."
              description="Três planos para três momentos diferentes. Os valores abaixo são apenas demonstrativos — a FORJA FITNESS é uma marca fictícia criada para portfólio."
            />
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <span className="border-graphite-500 text-off-dim inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] tracking-[0.25em] uppercase">
              <span className="bg-lime inline-block h-1.5 w-1.5 rounded-full" />
              Preços demonstrativos
            </span>
          </div>
        </div>

        <ul className="mt-14 grid gap-5 md:gap-6 lg:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal
              as="li"
              delay={i * 0.08}
              key={p.id}
              className={`relative flex flex-col overflow-hidden rounded-sm border p-7 md:p-8 ${
                p.highlighted
                  ? "border-lime bg-lime text-ink"
                  : "border-graphite-500/70 bg-graphite text-off"
              }`}
            >
              {p.highlighted && (
                <span className="bg-ink text-lime absolute top-5 right-5 inline-flex rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.2em] uppercase">
                  Destaque
                </span>
              )}
              <div>
                <h3 className="h-display text-4xl md:text-5xl">{p.name}</h3>
                <p
                  className={`mt-2 text-sm ${
                    p.highlighted ? "text-ink/75" : "text-off-dim"
                  }`}
                >
                  {p.tagline}
                </p>
              </div>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="h-display text-5xl md:text-6xl">
                  {p.price}
                </span>
                <span
                  className={`text-sm font-medium ${
                    p.highlighted ? "text-ink/70" : "text-mute"
                  }`}
                >
                  {p.period}
                </span>
              </div>
              <p
                className={`mt-1 text-[11px] tracking-[0.25em] uppercase ${
                  p.highlighted ? "text-ink/60" : "text-mute"
                }`}
              >
                preço demonstrativo · marca fictícia
              </p>

              <ul className="mt-7 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Check
                      size={16}
                      strokeWidth={2.5}
                      className={`mt-0.5 shrink-0 ${
                        p.highlighted ? "text-ink" : "text-lime"
                      }`}
                    />
                    <span
                      className={
                        p.highlighted ? "text-ink/90" : "text-off/90"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#interesse"
                className={`group mt-8 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors ${
                  p.highlighted
                    ? "bg-ink text-lime hover:bg-graphite-700"
                    : "border-off/20 text-off hover:bg-graphite-700/80 border"
                }`}
              >
                {p.cta}
                <ArrowRight
                  size={14}
                  strokeWidth={2.5}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
