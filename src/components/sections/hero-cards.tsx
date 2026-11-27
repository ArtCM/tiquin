import { ChevronRight, type LucideIcon } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

export type HeroCardItem = { icon: LucideIcon; title: string; text: string };

/**
 * Cards translúcidos do rodapé dos headers (vão no `footer` do PageHero).
 * `steps` numera os cards e liga um ao outro com setas (usado em "Como funciona").
 */
export function HeroCards({
  label,
  items,
  steps = false,
}: {
  label: string;
  items: HeroCardItem[];
  steps?: boolean;
}) {
  return (
    <div>
      <p className="text-creme/60 mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase">
        <span className="bg-amarelo h-px w-8" />
        {label}
      </p>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        {items.map(({ icon: Icon, title, text }, i) => (
          // O Reveal cuida só da entrada; o hover fica no card interno
          <Reveal as="li" key={title} delay={i * 100} className="relative flex">
            {/* seta ligando um passo ao outro (só no desktop) */}
            {steps && i > 0 && (
              <span
                aria-hidden
                className="bg-amarelo text-grafite absolute top-1/2 -left-5.5 z-10 hidden size-7 -translate-y-1/2 items-center justify-center rounded-full shadow-lg shadow-black/30 lg:flex"
              >
                <ChevronRight className="size-4" strokeWidth={3} />
              </span>
            )}
            <div className="group/hc relative flex flex-1 flex-col items-start gap-3 rounded-[1.75rem] bg-white/10 p-4 ring-1 ring-white/15 backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1.5 hover:bg-white/15 hover:shadow-xl hover:ring-amarelo/50 hover:shadow-black/30 motion-reduce:hover:translate-y-0 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
              <span className="bg-amarelo text-grafite flex size-10 shrink-0 items-center justify-center rounded-full transition-transform sm:size-12 duration-300 group-hover/hc:scale-110">
                <Icon className="size-5" />
              </span>
              <span className={cn(steps && "sm:pr-6")}>
                <span className="block font-bold">{title}</span>
                <span className="text-creme/70 block text-sm leading-snug">{text}</span>
              </span>
              {/* número do passo; fica amarelo no hover */}
              {steps && (
                <span className="font-heading text-creme/25 group-hover/hc:text-amarelo absolute top-3 right-4 text-lg font-extrabold transition-colors duration-300 sm:top-4 sm:right-5">
                  {String(i + 1).padStart(2, "0")}
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
