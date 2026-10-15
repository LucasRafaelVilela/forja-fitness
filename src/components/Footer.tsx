import { Logo } from "./Logo";
import { NAV_LINKS } from "../data";

const YEAR = new Date().getFullYear();

export function Footer() {
  const year = YEAR;
  return (
    <footer className="border-graphite-500/60 bg-ink relative border-t">
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="text-off-dim mt-5 max-w-sm text-sm leading-relaxed">
              FORJA FITNESS é uma marca <strong className="text-off">fictícia</strong>,
              criada exclusivamente como projeto de demonstração de
              desenvolvimento web. Nenhuma relação com academias reais.
            </p>
            <p className="text-mute mt-4 text-xs">
              Planos, valores e informações exibidos são <em>demonstrativos</em> e
              não correspondem a qualquer oferta comercial.
            </p>
          </div>

          <nav aria-label="Rodapé" className="lg:col-span-4">
            <p className="text-mute mb-4 text-xs tracking-[0.3em] uppercase">
              Navegação
            </p>
            <ul className="grid grid-cols-2 gap-y-2 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-off-dim hover:text-off transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#interesse"
                  className="text-off-dim hover:text-off transition-colors"
                >
                  Contato
                </a>
              </li>
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="text-mute mb-4 text-xs tracking-[0.3em] uppercase">
              Créditos
            </p>
            <p className="text-off-dim text-sm leading-relaxed">
              Fotografias sob a Licença Unsplash. Veja{" "}
              <code className="bg-graphite text-off rounded px-1.5 py-0.5 text-xs">
                IMAGE_SOURCES.md
              </code>{" "}
              para a lista de autores.
            </p>
          </div>
        </div>

        <div className="border-graphite-500/60 mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs md:flex-row md:items-center">
          <p className="text-mute">
            © {year} FORJA FITNESS · projeto demonstrativo · marca fictícia.
          </p>
          <p className="text-mute">
            Feito com React, Vite, Tailwind e Motion.
          </p>
        </div>
      </div>
    </footer>
  );
}
