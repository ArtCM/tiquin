import Image from "next/image";

import { cn } from "@/lib/utils";

const logos = {
  // Logo escuro, sem slogan — para fundos claros
  dark: { src: "/Tiquin1.png", width: 1357, height: 604 },
  // Logo claro, com slogan "Tem um tiquin de tudo." — para fundos escuros
  light: { src: "/Tiquin2.png", width: 1357, height: 1096 },
  // Logo claro com slogan mais próximo do símbolo — usado no footer
  lightTagline: { src: "/logo-clara.png", width: 1357, height: 874 },
} as const;

// Altura (no arquivo) da parte "tiquin MARKET", sem o slogan
const SYMBOL_HEIGHT = 620;

export function Logo({
  className,
  tone = "dark",
  priority,
  hideSlogan,
}: {
  className?: string;
  tone?: keyof typeof logos;
  priority?: boolean;
  /** Mostra só "tiquin MARKET", cortando o slogan do logo claro (ex.: navbar). */
  hideSlogan?: boolean;
}) {
  const logo = logos[tone];

  if (hideSlogan && tone !== "dark") {
    return (
      <span
        className={cn("block h-10 overflow-hidden", className)}
        style={{ aspectRatio: `${logo.width} / ${SYMBOL_HEIGHT}` }}
      >
        <Image
          src={logo.src}
          width={logo.width}
          height={logo.height}
          alt="Tiquin Market"
          preload={priority}
          className="block h-auto w-full"
        />
      </span>
    );
  }

  return (
    <Image
      src={logo.src}
      width={logo.width}
      height={logo.height}
      alt="Tiquin Market"
      preload={priority}
      className={cn("h-10 w-auto", className)}
    />
  );
}
