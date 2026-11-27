import Image from "next/image";

import { CheeseHoles } from "@/components/brand/cheese-holes";
import { Tag } from "@/components/brand/tag";
import { cn } from "@/lib/utils";

/**
 * Header padrão de todas as páginas (modelo da home): foto de fundo, tag, título, texto e CTAs.
 * Ocupa a altura da tela, até o limite de 68rem (~1088px) em telas muito altas; o conteúdo começa no topo e o `footer` (cards) fica no fim da tela.
 * No desktop, título e espaçamentos acompanham a altura da tela para tudo caber sem rolagem.
 * `size="compact"`: header mais baixo, para páginas sem cards no header (Vantagens, Nossas lojas).
 */
export function PageHero({
  tag,
  title,
  description,
  image,
  imageAlt,
  children,
  footer,
  size = "full",
}: {
  tag: string;
  title: React.ReactNode;
  description: React.ReactNode;
  image: string;
  imageAlt: string;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  size?: "full" | "compact";
}) {
  return (
    <section>
      <div
        className={cn(
          "bg-grafite text-creme relative flex w-full flex-col overflow-hidden rounded-b-[2.5rem]",
          size === "full" ? "min-h-[min(100svh,68rem)]" : "min-h-[clamp(32rem,72svh,44rem)]"
        )}
      >
        <Image src={image} alt={imageAlt} fill preload sizes="100vw" className="object-cover" />
        <div className="from-grafite via-grafite/75 to-grafite/20 absolute inset-0 bg-linear-to-t" />
        <div className="from-grafite/70 absolute inset-0 bg-linear-to-r to-transparent" />
        <CheeseHoles variant="corner" color="bg-amarelo/30" className="opacity-60" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col px-6 pt-36 pb-10 sm:px-10 sm:pb-14 lg:pt-[clamp(6.5rem,13svh,9rem)] lg:pb-[clamp(3rem,8svh,5.5rem)]">
          <div className="max-w-3xl">
            <Tag tone="glass">{tag}</Tag>
            {/* no desktop o título diminui em telas baixas (máx. 5.62rem) */}
            <h1 className="mt-6 text-[2.5rem] leading-[0.95] font-extrabold text-balance uppercase sm:text-6xl lg:text-[min(5.62rem,8.2svh)]">
              {title}
            </h1>
            <p className="text-creme/80 mt-6 max-w-2xl text-lg leading-relaxed sm:text-xl lg:mt-[clamp(1rem,2.5svh,1.5rem)]">
              {description}
            </p>
            {children && (
              <div className="mt-8 flex flex-wrap gap-3 lg:mt-[clamp(1.25rem,3svh,2rem)]">{children}</div>
            )}
          </div>
          {footer && (
            // cards empurrados para o fim da tela (mt-auto), com espaço mínimo acima
            <div className="mt-auto pt-12 lg:pt-[clamp(1.5rem,4svh,3rem)]">{footer}</div>
          )}
        </div>
      </div>
    </section>
  );
}
