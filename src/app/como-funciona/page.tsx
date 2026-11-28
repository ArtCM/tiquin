import { ArrowRight, ArrowUpRight, CreditCard, DoorOpen, ScanLine, ShoppingBasket } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

import { ctaVariants } from "@/components/layout/cta-styles";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Differentials } from "@/components/sections/differentials";
import { HeroCards } from "@/components/sections/hero-cards";
import { LogisticsTimeline } from "@/components/sections/logistics-timeline";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section-heading";
import { images, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Como funciona",
  description:
    "Entenda como o Tiquin Market funciona: do projeto sem custo à reposição frequente dos produtos no seu espaço.",
};

const flow = [
  { icon: DoorOpen, title: "Entre", text: "Acesso liberado para quem frequenta o espaço." },
  { icon: ShoppingBasket, title: "Escolha", text: "Produtos para o dia a dia e um pouco mais." },
  { icon: ScanLine, title: "Escaneie", text: "No totem os produtos escolhidos." },
  { icon: CreditCard, title: "Pague", text: "Com cartão de crédito, débito, VA, VR e Pix." },
];

export default function ComoFuncionaPage() {
  return (
    <>
      <PageHero
        tag="Como funciona"
        title={
          <>
            Simples para quem contrata, <span className="text-amarelo">prático</span> para quem usa
          </>
        }
        description="O condomínio cede o espaço e a Tiquin cuida de todo o resto. O morador desce, escolhe, paga no totem e volta para casa — a qualquer hora."
        image={images.foto6}
        imageAlt="Mini mercado Tiquin por dentro"
        footer={<HeroCards label="Sua compra em 4 passos" items={flow} steps />}
      >
        <Link href="/contato" className={ctaVariants({ size: "lg" })}>
          Solicite seu projeto sem custo
          <ArrowUpRight className="transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
        </Link>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={ctaVariants({ variant: "glass", size: "lg" })}
        >
          <FaWhatsapp />
          Falar no WhatsApp
        </a>
      </PageHero>

      {/* 1 — Pensado para quem usa */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <SectionHeading
            tag="Pensado para quem usa"
            title={
              <>
                Nosso principal objetivo:{" "}
                <span className="bg-amarelo rounded-full px-3">facilitar</span> o seu dia
              </>
            }
            description="Cada detalhe da nossa estrutura foi pensado para entregar comodidade e conforto de verdade: a loja aberta quando você precisa, com o que você procura e do jeito que deveria estar."
          />
          <Reveal delay={100} className="relative aspect-[4/3] overflow-hidden rounded-[2.5rem]">
            <Image
              src={images.comodidade}
              alt="Cliente comprando no mini mercado Tiquin"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </Reveal>
        </div>
      </Section>

      {/* 2 — Nosso processo */}
      <Section className="pt-0 sm:pt-0">
        <SectionHeading
          align="center"
          tag="Nosso processo"
          title="Do projeto ao abastecimento constante"
          description="Pensamos em todos os detalhes para que cada loja seja completa. Cuidamos de todo o processo, do planejamento ao abastecimento contínuo, para que nunca falte praticidade, comodidade e um tiquin de tudo por perto."
        />
        <LogisticsTimeline />
      </Section>

      {/* 3 — Nossos diferenciais (versão amarela, para não repetir a home) */}
      <Differentials tone="yellow" />

      <CtaBanner
        tone="dark"
        title={
          <>
            Metro quadrado parado não ajuda ninguém. Um <span className="text-amarelo">Tiquin</span> sim.
          </>
        }
        description="Descubra como um espaço inutilizado pode ter um potencial enorme de facilitar a vida de quem frequenta o ambiente."
      >
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={ctaVariants({ size: "lg" })}
        >
          <FaWhatsapp />
          Falar no WhatsApp
        </a>
        <Link href="/vantagens" className={ctaVariants({ variant: "glass", size: "lg" })}>
          Vantagens
          <ArrowRight className="transition-transform group-hover/cta:translate-x-1" />
        </Link>
      </CtaBanner>
    </>
  );
}
