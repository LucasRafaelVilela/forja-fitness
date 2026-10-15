import { useState } from "react";
import { Plus } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { FAQ } from "../data";
import { SectionHeading } from "./SectionHeading";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const reduce = useReducedMotion();

  return (
    <section id="faq" className="relative py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="FAQ"
              title="Perguntas que o pessoal faz."
              description="Respostas honestas, dentro do escopo demonstrativo deste projeto."
            />
          </div>
          <div className="lg:col-span-8">
            <ul className="border-graphite-500/70 border-t">
              {FAQ.map((item, i) => {
                const isOpen = open === i;
                return (
                  <li
                    key={item.q}
                    className="border-graphite-500/70 border-b"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${i}`}
                      id={`faq-trigger-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-5 text-left md:py-6"
                    >
                      <span className="h-display text-off text-xl md:text-2xl">
                        {item.q}
                      </span>
                      <span
                        className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-lime bg-lime text-ink"
                            : "border-graphite-500 text-off-dim group-hover:text-off"
                        }`}
                      >
                        <Plus
                          size={16}
                          strokeWidth={2.5}
                          className={`transition-transform duration-300 ${
                            isOpen ? "rotate-45" : "rotate-0"
                          }`}
                        />
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`faq-panel-${i}`}
                          role="region"
                          aria-labelledby={`faq-trigger-${i}`}
                          key="content"
                          initial={reduce ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={
                            reduce ? { opacity: 0 } : { height: 0, opacity: 0 }
                          }
                          transition={{ duration: 0.3, ease: "easeOut" }}
                          className="overflow-hidden"
                        >
                          <p className="text-off-dim pr-10 pb-6 text-base leading-relaxed">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
