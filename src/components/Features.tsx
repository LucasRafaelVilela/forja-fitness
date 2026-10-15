import { DIFFERENTIALS } from "../data";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

export function Features() {
  return (
    <section
      id="diferenciais"
      className="bg-graphite border-graphite-500/60 relative border-y py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Diferenciais"
              title="O que a gente faz diferente."
              description="Quatro ideias que atravessam o treino, do primeiro atendimento à sessão do fim do ciclo."
            />
          </div>
          <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-7">
            {DIFFERENTIALS.map((d, i) => {
              const Icon = d.icon;
              return (
                <Reveal as="li" delay={i * 0.06} key={d.title}>
                  <div className="border-graphite-500 flex items-center justify-between border-b pb-3">
                    <span className="h-display text-mute text-sm">
                      0{i + 1}
                    </span>
                    <Icon size={18} className="text-lime" strokeWidth={2} />
                  </div>
                  <h3 className="h-display text-off mt-5 text-2xl md:text-3xl">
                    {d.title}
                  </h3>
                  <p className="text-off-dim mt-3 text-sm leading-relaxed">
                    {d.description}
                  </p>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
