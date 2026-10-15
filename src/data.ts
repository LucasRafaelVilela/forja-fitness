import type { LucideIcon } from "lucide-react";
import {
  Dumbbell,
  Flame,
  Timer,
  Target,
  Repeat,
  Compass,
  Volume2,
} from "lucide-react";

export type NavLink = { label: string; href: string };
export type Modality = {
  id: string;
  name: string;
  description: string;
  image: string;
  icon: LucideIcon;
  tag: string;
};
export type Differential = {
  title: string;
  description: string;
  icon: LucideIcon;
};
export type Plan = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  period: string;
  highlighted?: boolean;
  features: string[];
  cta: string;
};
export type FaqItem = { q: string; a: string };
export type GalleryItem = { src: string; alt: string; span?: "tall" | "wide" };

export const NAV_LINKS: NavLink[] = [
  { label: "Modalidades", href: "#modalidades" },
  { label: "Diferenciais", href: "#diferenciais" },
  { label: "Planos", href: "#planos" },
  { label: "Galeria", href: "#galeria" },
  { label: "FAQ", href: "#faq" },
];

export const IDENTITY_WORDS = [
  "FORÇA",
  "DISCIPLINA",
  "CONSTÂNCIA",
  "EVOLUÇÃO",
  "FOCO",
  "RITMO",
];

export const MODALITIES: Modality[] = [
  {
    id: "musculacao",
    name: "Musculação",
    tag: "Força estrutural",
    description:
      "Programa centrado em padrões compostos e carga progressiva — para construir base sólida sem atalhos.",
    image: "/images/musculacao.jpg",
    icon: Dumbbell,
  },
  {
    id: "funcional",
    name: "Treino Funcional",
    tag: "Potência aplicada",
    description:
      "Movimentos que transferem para a vida real: kettlebell, med-ball, salto e portabilidade da força.",
    image: "/images/funcional.jpg",
    icon: Flame,
  },
  {
    id: "condicionamento",
    name: "Condicionamento",
    tag: "Energia & resistência",
    description:
      "Intervalado contínuo: aprenda a sustentar esforço, controlar respiração e empurrar o limite com método.",
    image: "/images/condicionamento.jpg",
    icon: Timer,
  },
];

export const DIFFERENTIALS: Differential[] = [
  {
    title: "Treino com propósito",
    description:
      "Nada aleatório. Cada bloco tem objetivo claro — e você sabe exatamente por que está executando.",
    icon: Target,
  },
  {
    title: "Consistência acima de atalhos",
    description:
      "A gente estrutura rotina possível para a sua semana. Resultado vem da repetição honesta, não do hype.",
    icon: Repeat,
  },
  {
    title: "Evolução no seu ritmo",
    description:
      "Ciclos curtos, releitura e ajuste. A progressão respeita seu histórico, sono, dor e disponibilidade.",
    icon: Compass,
  },
  {
    title: "Ambiente focado no treino",
    description:
      "Música no ponto, limpeza em dia e espaço de trabalho pensado — sem distrações, sem turma de corredor.",
    icon: Volume2,
  },
];

export const PLANS: Plan[] = [
  {
    id: "essencial",
    name: "Essencial",
    tagline: "Para quem está começando a rotina.",
    price: "R$ 119",
    period: "/mês",
    cta: "Quero esse",
    features: [
      "Acesso à musculação",
      "Avaliação inicial",
      "Horário comercial (seg a sex)",
      "App de treino padrão",
    ],
  },
  {
    id: "performance",
    name: "Performance",
    tagline: "Para evoluir com acompanhamento.",
    price: "R$ 189",
    period: "/mês",
    highlighted: true,
    cta: "Começar agora",
    features: [
      "Acesso total (musculação + funcional)",
      "Programação individualizada",
      "Horário estendido (seg a sáb)",
      "Reavaliação a cada 8 semanas",
      "App com histórico de carga",
    ],
  },
  {
    id: "ilimitado",
    name: "Ilimitado",
    tagline: "Quem já treina sério.",
    price: "R$ 249",
    period: "/mês",
    cta: "Quero esse",
    features: [
      "Tudo do Performance",
      "Condicionamento + mobilidade",
      "Horário integral com acesso 7 dias",
      "Sessão mensal 1:1 com coach",
      "Prioridade de agenda",
    ],
  },
];

export const FAQ: FaqItem[] = [
  {
    q: "Como escolho o plano certo?",
    a: "Comece pelo que cabe na sua semana. Se treinar 2–3x é o possível agora, o Essencial funciona. Se busca acompanhamento próximo, o Performance se encaixa. O Ilimitado é para quem já tem rotina consolidada e quer margem.",
  },
  {
    q: "Qual modalidade é mais adequada para começar?",
    a: "Musculação costuma ser o ponto de partida mais previsível — padrões simples, carga controlada e feedback imediato. Com base criada, funcional e condicionamento entram para dar transferência e capacidade.",
  },
  {
    q: "Como funciona uma aula experimental?",
    a: "Nesta versão demonstrativa não há aula real agendada. Em uma academia real, a prática costuma envolver avaliação curta e um treino guiado para você sentir a dinâmica antes de decidir.",
  },
  {
    q: "Preciso ter experiência anterior?",
    a: "Não. O trabalho é adaptado ao seu histórico — se você nunca treinou, começa pelos padrões básicos; se já treina, o plano respeita o que você já construiu.",
  },
  {
    q: "A FORJA FITNESS existe de verdade?",
    a: "Não. A marca é fictícia, criada apenas como projeto demonstrativo de desenvolvimento web. Valores, planos e textos são ilustrativos.",
  },
];

export const GALLERY: GalleryItem[] = [
  { src: "/images/g1.jpg", alt: "Atleta levantando barra em treino de força", span: "tall" },
  { src: "/images/g2.jpg", alt: "Barra olímpica em ambiente de academia, em preto e branco" },
  { src: "/images/g3.jpg", alt: "Supino com barra em bancada" },
  { src: "/images/g4.jpg", alt: "Rack de halteres em academia moderna", span: "wide" },
];
