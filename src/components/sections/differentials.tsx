import {
  Banknote,
  Check,
  CircleDollarSign,
  CreditCard,
  Croissant,
  PartyPopper,
  ShoppingBasket,
  ThumbsUp,
} from "lucide-react";

import { CheeseHoles } from "@/components/brand/cheese-holes";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

import { Section, SectionHeading } from "./section-heading";

// Trechos em <B> ficam em negrito (como no material de referência)
function B({ children }: { children: React.ReactNode }) {
  return (
    <strong className="text-creme group-hover:text-grafite group-data-[tone=yellow]/diff:text-creme group-data-[tone=yellow]/diff:group-hover:text-grafite font-extrabold transition-colors duration-300">
      {children}
    </strong>
  );
}

const items = [
  {
    icon: ThumbsUp,
    text: (
      <>
        <B>Operação própria, sem modelo engessado</B> de franquia com royalties.
      </>
    ),
  },
  {
    icon: Banknote,
    text: (
      <>
        <B>Possibilidade de repasse</B> para os condomínios e empresas.
      </>
    ),
  },
  {
    icon: PartyPopper,
    text: (
      <>
        <B>Possibilidade</B> de organização de eventos <B>gastronômicos.</B>
      </>
    ),
  },
  {
    icon: Croissant,
    text: (
      <>
        <B>Possibilidade</B> de inclusão de <B>produtos de padaria.</B>
      </>
    ),
  },
  {
    icon: ShoppingBasket,
    text: (
      <>
        Mix de produtos <B>personalizado. Marcas selecionadas.</B>
      </>
    ),
  },
  {
    icon: Check,
    text: (
      <>
        <B>Reposição frequente</B> de produtos. <B>Abastecimento real.</B>
      </>
    ),
  },
  {
    icon: CircleDollarSign,
    text: (
      <>
        <B>Preço justo</B> de mini mercado. Compra com <B>distribuidoras.</B>
      </>
    ),
  },
  {
    icon: CreditCard,
    text: (
      <>
        Aceitamos <B>VA, VR e diversos cartões de benefícios.</B>
      </>
    ),
  },
];

/**
 * `tone="dark"` (padrão, home): fundo grafite, cards ficam amarelos no hover.
 * `tone="yellow"` (Como funciona): fundo amarelo com cards grafite (hover: card fica branco + ícone gira).
 */
export function Differentials({ tone = "dark" }: { tone?: "dark" | "yellow" }) {
  const yellow = tone === "yellow";
  return (
    <Section className="py-4 sm:py-4">
      <div
        data-tone={tone}
        className={cn(
          "group/diff relative overflow-hidden rounded-[2.5rem] px-6 py-16 sm:px-12 sm:py-24",
          yellow ? "bg-amarelo text-grafite" : "bg-grafite text-creme"
        )}
      >
        <CheeseHoles color={yellow ? "bg-amarelo-dark/50" : "bg-amarelo/15"} />
        <div className="relative">
          <SectionHeading
            tone={yellow ? "light" : "dark"}
            tag="Nossos diferenciais"
            title={
              <>
                Feito para fazer a{" "}
                <span className={yellow ? "bg-grafite text-amarelo rounded-full px-3" : "text-amarelo"}>
                  diferença
                </span>{" "}
                no seu dia a dia
              </>
            }
            description={
              <span className={yellow ? "text-grafite/80" : undefined}>
                Ter um Tiquin por perto é ter além da conveniência comum na rotina. Conheça os nossos
                diferenciais e como podemos facilitar a sua vida:
              </span>
            }
          />
          <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {items.map(({ icon: Icon, text }, i) => (
              // O Reveal cuida só da entrada; o hover fica no card interno (para a transição funcionar)
              <Reveal as="li" key={i} delay={i * 80} className="flex">
                <div
                  className={cn(
                    "group flex-1 rounded-[2rem] p-7 transition-all duration-300 ease-out motion-reduce:hover:translate-0",
                    yellow
                      ? // Hover: card fica branco, sobe um pouco e ganha sombra suave
                        "bg-grafite text-creme ring-1 ring-grafite hover:bg-white hover:text-grafite hover:ring-white hover:-translate-y-1.5 hover:shadow-xl hover:shadow-grafite/20"
                      : "hover:bg-amarelo hover:text-grafite bg-white/5 ring-1 ring-white/10 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-amarelo/20 hover:ring-amarelo"
                  )}
                >
                  <span
                    className={cn(
                      "flex size-14 items-center justify-center rounded-full transition-all duration-300 group-hover:scale-110",
                      yellow
                        ? "bg-amarelo text-grafite group-hover:-rotate-12 motion-reduce:group-hover:rotate-0"
                        : "bg-amarelo text-grafite group-hover:bg-grafite group-hover:text-amarelo"
                    )}
                  >
                    <Icon className="size-6" />
                  </span>
                  <p
                    className={cn(
                      "mt-6 text-lg leading-snug transition-colors duration-300",
                      yellow
                        ? "text-creme/75 group-hover:text-grafite/75"
                        : "text-creme/70 group-hover:text-grafite/80"
                    )}
                  >
                    {text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
