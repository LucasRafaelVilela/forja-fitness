import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
  const reduce = useReducedMotion();
  const fadeUp = (delay = 0) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <section
      id="top"
      className="relative overflow-hidden pt-24 md:pt-32"
      aria-label="Apresentação"
    >
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_at_top,rgba(198,255,45,0.08),transparent_60%)]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="relative lg:col-span-7">
            <motion.p
              {...fadeUp(0)}
              className="text-mute mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[11px] tracking-[0.25em] uppercase md:text-xs md:tracking-[0.3em]"
            >
              <span className="bg-lime inline-block h-px w-10" />
              <span>Edição 2026</span>
              <span className="hidden sm:inline" aria-hidden="true">·</span>
              <span>marca demonstrativa</span>
            </motion.p>

            <motion.h1
              {...fadeUp(0.05)}
              className="h-display text-off text-[14vw] leading-[0.9] sm:text-[11vw] md:text-[8.5rem] lg:text-[10rem] xl:text-[11.5rem]"
            >
              Forje sua
              <br />
              melhor
              <br />
              {/* margem só nesta linha: o til do "Ã" (Anton) invadia a linha de cima com entrelinha 0.9 */}
              <span className="relative mt-[0.22em] inline-block">
                versão
                <span
                  aria-hidden="true"
                  className="bg-lime absolute -right-5 -bottom-2 h-3 w-3 rounded-[2px] md:-right-8 md:h-4 md:w-4"
                />
              </span>
              .
            </motion.h1>

            <motion.p
              {...fadeUp(0.15)}
              className="text-off-dim mt-8 max-w-xl text-base md:text-lg"
            >
              Treino com estrutura, consistência acima de atalhos e um ambiente
              desenhado para você ocupar o seu espaço. Sem promessas de milagre
              — só método, repetição e evolução no seu ritmo.
            </motion.p>

            <motion.div
              {...fadeUp(0.25)}
              className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#planos"
                className="group bg-lime text-ink hover:bg-lime-500 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition-colors"
              >
                Ver planos
                <ArrowRight
                  size={16}
                  strokeWidth={2.5}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </a>
              <a
                href="#modalidades"
                className="group border-graphite-500 text-off hover:border-off-dim/50 hover:bg-graphite-700/60 inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-medium transition-colors"
              >
                <Play size={14} strokeWidth={2.5} className="text-lime" />
                Conhecer modalidades
              </a>
            </motion.div>

            <motion.dl
              {...fadeUp(0.35)}
              className="border-graphite-500/70 text-off-dim mt-14 grid grid-cols-3 gap-4 border-t pt-6 text-sm sm:gap-6"
            >
              <div>
                <dt className="text-mute text-[11px] tracking-[0.14em] uppercase sm:text-xs sm:tracking-[0.2em]">
                  Modalidades
                </dt>
                <dd className="h-display text-off mt-2 text-3xl">03</dd>
              </div>
              <div>
                <dt className="text-mute text-[11px] tracking-[0.14em] uppercase sm:text-xs sm:tracking-[0.2em]">
                  Planos
                </dt>
                <dd className="h-display text-off mt-2 text-3xl">03</dd>
              </div>
              <div>
                <dt className="text-mute text-[11px] tracking-[0.14em] uppercase sm:text-xs sm:tracking-[0.2em]">
                  Promessas
                </dt>
                <dd className="h-display text-off mt-2 text-3xl">00</dd>
              </div>
            </motion.dl>
          </div>

          <div className="relative lg:col-span-5">
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] as const }}
              className="border-graphite-500/60 bg-graphite relative aspect-[4/5] overflow-hidden rounded-sm border lg:aspect-[3/4]"
            >
              <img
                src="/images/hero.jpg"
                alt="Atleta de boxe em sala de treino"
                className="absolute inset-0 h-full w-full object-cover"
                width={1600}
                height={2000}
                fetchPriority="high"
                decoding="async"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between">
                <div>
                  <p className="text-mute text-[11px] tracking-[0.3em] uppercase">
                    Ficha 001
                  </p>
                  <p className="h-display text-off text-2xl">
                    Começa aqui.
                  </p>
                </div>
                <span className="bg-lime text-ink h-display grid h-10 w-10 place-items-center rounded-full text-base">
                  F
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="border-graphite-500/80 bg-ink/90 absolute -bottom-6 -left-5 hidden rounded-sm border p-4 shadow-2xl md:block lg:-left-10"
            >
              <p className="text-mute text-[11px] tracking-[0.3em] uppercase">
                Hoje
              </p>
              <p className="text-off mt-1 max-w-[11rem] text-sm leading-snug">
                "O trabalho de ontem não aparece sem o de hoje."
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
