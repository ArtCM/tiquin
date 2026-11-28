import { CheeseHoles } from "@/components/brand/cheese-holes";
import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

import { Section } from "./section-heading";

/** Faixa de CTA no fim das páginas. Amarela por padrão; `tone="dark"` para páginas em que a seção anterior já é amarela. */
export function CtaBanner({
  title,
  description,
  children,
  className,
  tone = "yellow",
}: {
  title: React.ReactNode;
  description: React.ReactNode;
  children: React.ReactNode;
  /** classes extras da seção (ex.: diminuir o espaço acima) */
  className?: string;
  tone?: "yellow" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Section className={className}>
      <Reveal
        className={cn(
          "relative overflow-hidden rounded-[2.5rem] px-6 py-14 sm:px-14 sm:py-20",
          dark ? "bg-grafite text-creme" : "bg-amarelo text-grafite"
        )}
      >
        <CheeseHoles color={dark ? "bg-amarelo/15" : "bg-amarelo-dark/50"} />
        <div className="relative flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-4xl leading-[1] font-extrabold text-balance uppercase sm:text-6xl">{title}</h2>
            <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-creme/75" : "text-grafite/80")}>{description}</p>
          </div>
          <div className="flex flex-wrap gap-3">{children}</div>
        </div>
      </Reveal>
    </Section>
  );
}
