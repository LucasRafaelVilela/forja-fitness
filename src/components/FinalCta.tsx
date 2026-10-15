import { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";

export function FinalCta() {
  const reduce = useReducedMotion();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [goal, setGoal] = useState<"forca" | "funcional" | "cond" | "">("");
  const [touched, setTouched] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const nameError =
    touched && name.trim().length < 2
      ? "Digite pelo menos 2 letras."
      : null;
  const contactError =
    touched && contact.trim().length < 4
      ? "Informe e-mail ou telefone para registro local."
      : null;

  const canSubmit = !nameError && !contactError && name && contact && goal;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!name || !contact || !goal) return;
    setSubmitted(true);
  }

  return (
    <section
      id="interesse"
      className="relative overflow-hidden py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: "url(/images/cta.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div
        aria-hidden="true"
        className="from-ink via-ink/85 to-ink/70 absolute inset-0 bg-gradient-to-r"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <p className="text-mute mb-5 flex items-center gap-3 text-xs tracking-[0.3em] uppercase">
              <span className="bg-lime inline-block h-px w-10" />
              Chamada final
            </p>
            <h2 className="h-display text-off text-5xl leading-[0.95] md:text-7xl lg:text-[5.5rem]">
              Vem treinar.
              <br />
              <span className="text-lime">O resto é desculpa.</span>
            </h2>
            <p className="text-off-dim mt-6 max-w-lg text-base md:text-lg">
              Como esse projeto é uma demonstração, o formulário abaixo roda
              inteiramente no seu navegador. Nenhum dado é enviado para
              servidor — só confirmação visual local.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="border-graphite-500/70 bg-graphite/80 relative rounded-sm border p-6 backdrop-blur-sm md:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {submitted ? (
                  <motion.div
                    key="done"
                    initial={reduce ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex flex-col items-start gap-4 py-6"
                    role="status"
                    aria-live="polite"
                  >
                    <span className="bg-lime text-ink grid h-12 w-12 place-items-center rounded-full">
                      <Check size={22} strokeWidth={3} />
                    </span>
                    <h3 className="h-display text-off text-3xl">
                      Interesse registrado localmente.
                    </h3>
                    <p className="text-off-dim text-sm">
                      Seus dados não foram enviados para nenhum servidor — eles
                      vivem apenas nesta aba. É só uma simulação para
                      demonstração.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setContact("");
                        setGoal("");
                        setTouched(false);
                      }}
                      className="text-lime mt-2 text-sm font-semibold"
                    >
                      Enviar outro
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={reduce ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={onSubmit}
                    className="flex flex-col gap-5"
                    noValidate
                  >
                    <p className="text-off-dim text-xs tracking-[0.2em] uppercase">
                      Formulário demonstrativo
                    </p>

                    <div>
                      <label
                        htmlFor="f-name"
                        className="text-off mb-1.5 block text-sm font-medium"
                      >
                        Seu nome
                      </label>
                      <input
                        id="f-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onBlur={() => setTouched(true)}
                        aria-invalid={!!nameError}
                        aria-describedby={nameError ? "f-name-err" : undefined}
                        className="border-graphite-500 bg-ink text-off placeholder:text-mute focus:border-lime w-full rounded-sm border px-3.5 py-3 text-sm outline-none"
                        placeholder="Como quer ser chamado"
                      />
                      {nameError && (
                        <p
                          id="f-name-err"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {nameError}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="f-contact"
                        className="text-off mb-1.5 block text-sm font-medium"
                      >
                        E-mail ou telefone
                      </label>
                      <input
                        id="f-contact"
                        type="text"
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        onBlur={() => setTouched(true)}
                        aria-invalid={!!contactError}
                        aria-describedby={
                          contactError ? "f-contact-err" : undefined
                        }
                        className="border-graphite-500 bg-ink text-off placeholder:text-mute focus:border-lime w-full rounded-sm border px-3.5 py-3 text-sm outline-none"
                        placeholder="voce@email.com"
                        autoComplete="off"
                      />
                      {contactError && (
                        <p
                          id="f-contact-err"
                          className="mt-1.5 text-xs text-red-400"
                        >
                          {contactError}
                        </p>
                      )}
                    </div>

                    <fieldset>
                      <legend className="text-off mb-2 block text-sm font-medium">
                        O que você quer treinar?
                      </legend>
                      <div className="flex flex-wrap gap-2">
                        {(
                          [
                            ["forca", "Força"],
                            ["funcional", "Funcional"],
                            ["cond", "Condicionamento"],
                          ] as const
                        ).map(([val, lbl]) => (
                          <label
                            key={val}
                            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
                              goal === val
                                ? "border-lime bg-lime text-ink"
                                : "border-graphite-500 text-off-dim hover:border-off-dim/60"
                            }`}
                          >
                            <input
                              type="radio"
                              name="goal"
                              value={val}
                              checked={goal === val}
                              onChange={() => setGoal(val)}
                              className="sr-only"
                            />
                            {lbl}
                          </label>
                        ))}
                      </div>
                    </fieldset>

                    <button
                      type="submit"
                      disabled={touched && !canSubmit}
                      className="bg-lime text-ink hover:bg-lime-500 group mt-2 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Registrar interesse
                      <ArrowRight
                        size={14}
                        strokeWidth={2.5}
                        className="transition-transform group-hover:translate-x-0.5"
                      />
                    </button>

                    <p className="text-mute text-[11px] leading-relaxed">
                      Marca fictícia · dados ficam somente no navegador · nada
                      é enviado para servidor.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
