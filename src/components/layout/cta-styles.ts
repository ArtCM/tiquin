import { cva, type VariantProps } from "class-variance-authority";

/** Botões arredondados da marca — usados em <Link> e <a>. */
export const ctaVariants = cva(
  [
    "group/cta relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-bold outline-none",
    "transition-all duration-300 ease-out focus-visible:ring-4 focus-visible:ring-amarelo/50 [&_svg]:size-4 [&_svg]:shrink-0",
    // Hover: botão sobe e cresce levemente; ao clicar, "afunda"
    "hover:-translate-y-1 hover:scale-[1.04] active:translate-y-0 active:scale-[0.98]",
    // Brilho que atravessa o botão no hover
    "before:pointer-events-none before:absolute before:inset-y-0 before:-left-1/2 before:-z-10 before:w-1/2 before:-skew-x-12",
    "before:bg-linear-to-r before:from-transparent before:via-white/45 before:to-transparent",
    "before:-translate-x-full before:transition-transform before:duration-700 hover:before:translate-x-[400%]",
    "motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 motion-reduce:before:hidden",
  ],
  {
    variants: {
      variant: {
        primary:
          "bg-amarelo text-grafite hover:bg-amarelo-dark shadow-lg shadow-amarelo/25 hover:shadow-xl hover:shadow-amarelo/50",
        dark: "bg-grafite text-creme hover:bg-grafite-soft hover:shadow-xl hover:shadow-grafite/30",
        outline:
          "ring-2 ring-inset ring-grafite/15 text-grafite hover:bg-grafite hover:text-creme hover:ring-grafite hover:shadow-xl hover:shadow-grafite/20",
        glass:
          "bg-white/10 text-creme ring-1 ring-inset ring-white/25 backdrop-blur hover:bg-white/20 hover:ring-white/50 hover:shadow-xl hover:shadow-black/30",
        whatsapp:
          "bg-[#25d366] text-white hover:bg-[#1ebe5b] shadow-lg shadow-[#25d366]/25 hover:shadow-xl hover:shadow-[#25d366]/50",
      },
      size: {
        sm: "h-10 px-5 text-sm whitespace-nowrap",
        md: "h-12 px-6 text-sm whitespace-nowrap",
        // no celular o texto pode quebrar em 2 linhas (textos longos não vazam do botão); do tablet em diante, 1 linha
        lg: "min-h-14 max-w-full px-6 py-3 text-center text-base leading-tight sm:h-14 sm:px-8 sm:py-0 sm:whitespace-nowrap",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

export type CtaVariants = VariantProps<typeof ctaVariants>;
