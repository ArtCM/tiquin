"use client";

import { useEffect, useState } from "react";

import { useInView } from "@/components/motion/use-in-view";
import { cn } from "@/lib/utils";

const steps = [
  {
    title: "Visita técnica, contrato e projeto",
    text: "Avaliamos o espaço, entendemos o perfil do público e entregamos um projeto personalizado.",
  },
  {
    title: "Instalação completa",
    text: "Com o projeto aprovado, seguimos para a instalação da loja, com mobiliário, geladeiras, câmeras, totem de autoatendimento e mais. Quem contrata não se preocupa com nada e nós entregamos uma estrutura completa.",
  },
  {
    title: "Abastecimento inicial",
    text: "A loja é inaugurada com um mix personalizado, pensado para o público: mercearia, bebidas, congelados, snacks, higiene e muito mais.",
  },
  {
    title: "Monitoramento constante",
    text: "Acompanhamos o movimento da loja, as vendas e o estoque pelo nosso sistema. Garantimos a segurança e sabemos a hora certa de repor.",
  },
  {
    title: "Reposição frequente",
    text: "Nossa equipe repõe os produtos em rotas programadas, garantindo prateleiras sempre cheias e itens dentro da validade.",
  },
  {
    title: "Manutenção e suporte",
    text: "Limpeza, manutenção dos equipamentos e atendimento direto através do nosso WhatsApp para quem frequenta a loja e quer falar com a nossa equipe.",
  },
  {
    title: "Pesquisa de satisfação",
    text: "Um tempo após a inauguração e ao longo de toda a parceria, enviamos pesquisas de satisfação para ouvir direto de quem usa a loja como podemos entregar ainda mais.",
  },
];

const STEP_INTERVAL = 450;

export function LogisticsTimeline() {
  const [ref, inView] = useInView<HTMLOListElement>(0.15);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setInterval(() => {
      setActive((n) => {
        if (n >= steps.length) {
          clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, reduced ? 0 : STEP_INTERVAL);
    return () => clearInterval(id);
  }, [inView]);

  return (
    <ol ref={ref} className="relative mx-auto mt-16 max-w-5xl">
      {steps.map((step, i) => {
        const isOn = i < active;
        const right = i % 2 === 1;
        const isLast = i === steps.length - 1;
        return (
          <li
            key={step.title}
            className="group/step relative grid grid-cols-[3.5rem_1fr] gap-5 pb-10 last:pb-0 lg:grid-cols-[1fr_3.5rem_1fr] lg:gap-8"
          >
            {!isLast && (
              <span
                aria-hidden
                className="bg-grafite/10 absolute top-7 left-7 h-full w-1 -translate-x-1/2 overflow-hidden rounded-full lg:left-1/2"
              >
                <span
                  className={cn(
                    "bg-amarelo block h-full origin-top transition-transform duration-500 ease-out",
                    i + 1 < active ? "scale-y-100" : "scale-y-0"
                  )}
                />
              </span>
            )}
            <span
              className={cn(
                "font-heading relative z-10 col-start-1 row-start-1 flex size-14 items-center justify-center rounded-full text-lg font-extrabold transition-all duration-500 lg:col-start-2",
                isOn
                  ? "bg-amarelo text-grafite scale-100 shadow-lg shadow-amarelo/40 group-hover/step:scale-110"
                  : "bg-creme text-grafite/30 ring-grafite/10 scale-75 ring-2"
              )}
            >
              {i + 1}
            </span>
            <div
              className={cn(
                "bg-card col-start-2 row-start-1 rounded-[2rem] p-6 ring-1 ring-grafite/5 transition-all duration-700 ease-out sm:p-8",
                // Hover: card "salta" da tela — sobe, borda amarela e um traçado amarelo deslocado por trás
                "hover:ring-amarelo hover:-translate-y-1.5 hover:duration-300 motion-reduce:hover:translate-y-0 motion-reduce:hover:translate-x-0",
                right
                  ? // cards da direita: traçado para a direita, card sobe para a esquerda
                    "hover:-translate-x-1 hover:shadow-[8px_8px_0_0_var(--color-amarelo)] lg:col-start-3"
                  : // cards da esquerda (no celular também ficam à direita da linha)
                    "hover:-translate-x-1 hover:shadow-[8px_8px_0_0_var(--color-amarelo)] lg:col-start-1 lg:hover:translate-x-1 lg:hover:shadow-[-8px_8px_0_0_var(--color-amarelo)]",
                isOn ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              )}
            >
              <h3 className="text-xl font-extrabold sm:text-2xl">{step.title}</h3>
              <p className="text-muted-foreground mt-2 leading-relaxed">{step.text}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
