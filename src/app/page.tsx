import { ArrowRight, ArrowUpRight, Building2, Dumbbell, Hospital, Hotel, School, Store } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { CircleImage } from "@/components/brand/circle-image";
import { ctaVariants } from "@/components/layout/cta-styles";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { Differentials } from "@/components/sections/differentials";
import { Faq } from "@/components/sections/faq";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section-heading";
import { Stats } from "@/components/sections/stats";
import { images, whatsappLink } from "@/config/site";

const segments = [
  { icon: Building2, label: "Condomínios" },
  { icon: Store, label: "Empresas" },
  { icon: Hotel, label: "Hotéis" },
  { icon: Dumbbell, label: "Academias" },
  { icon: Hospital, label: "Hospitais" },
  { icon: School, label: "Escolas" },
];

const reasons = [
  {
    title: "Comodidade 24h",
    text: "Aquele item que está faltando ou que você quer, a qualquer hora do dia ou da noite.",
  },
  {
    title: "Valoriza o espaço",
    text: "Um minimercado que valoriza o espaço, se tornando um diferencial na hora de comprar ou alugar um imóvel, de escolher o hotel, a academia, a faculdade e até mesmo o hospital.",
  },
  {
    title: "Mais tempo e segurança",
    text: "Menos deslocamento, menos trânsito, menos filas e menos tempo na rua. Mais tempo e segurança para quem usa.",
  },
  {
    title: "Zero investimento e preocupação",
    text: "Quem cede o espaço não paga nada. Estrutura, produtos e operação ficam por nossa conta.",
  },
];

export default function HomePage() {
  return (
    <>
      <PageHero
        tag="Mini mercado autônomo 24h"
        title={
          <>
            O minimercado que <span className="text-amarelo">facilita</span> sua rotina.
            <span className="mt-3 block text-[0.45em] leading-tight">Do essencial ao surpreendente.</span>
          </>
        }
        description={
          <>
            O leite que acabou, o pão francês fresquinho pela manhã, o chocolate diferente para
            sobremesa, o energético para dar energia. Tem um tiquin de tudo a poucos passos.
            <span className="text-creme mt-3 block font-semibold">
              Mais comodidade para quem compra e zero custo e preocupação com a operação, para quem
              contrata.
            </span>
          </>
        }
        image={images.foto1}
        imageAlt="Mini mercado Tiquin instalado em condomínio"
        footer={<Stats />}
      >
        <Link href="/contato" className={ctaVariants({ size: "lg" })}>
          Solicite seu projeto sem custo
          <ArrowUpRight className="transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
        </Link>
        <Link href="/como-funciona" className={ctaVariants({ variant: "glass", size: "lg" })}>
          Como funciona
        </Link>
      </PageHero>

      {/* 2 — O que fazemos */}
      <Section>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading
              tag="O que fazemos"
              title={
                <>
                  Metro quadrado parado não ajuda ninguém. Um{" "}
                  <span className="bg-amarelo rounded-full px-3">Tiquin</span> sim.
                </>
              }
              description={
                <>
                  Somos um <strong className="text-grafite">minimercado autônomo que não fecha</strong>,
                  seja para condomínios, empresas, hotéis, academias ou instituições de ensino. Levando
                  um <strong className="text-grafite">mix de produtos personalizado</strong> para perto
                  de quem vive, trabalha, estuda, se hospeda ou utiliza esses locais.
                </>
              }
            />
            <Reveal delay={150}>
              <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
                Promovemos comodidade, conforto e praticidade para uma rotina mais simples. Tudo isso
                com <strong className="text-grafite">custo zero para quem contrata</strong>, e nenhuma
                preocupação com abastecimento, limpeza, manutenção e atendimento. Nossa equipe cuida
                de tudo!
              </p>
              {/* 2 tags por linha, todas com a mesma largura */}
              <ul className="mt-8 grid max-w-sm grid-cols-2 gap-2">
                {segments.map(({ icon: Icon, label }) => (
                  <li
                    key={label}
                    // Hover: inverte as cores (card amarelo, texto branco; bolinha branca com ícone preto)
                    className="group/seg bg-card hover:bg-amarelo flex cursor-default items-center gap-2 rounded-full py-1.5 pr-4 pl-1.5 text-sm font-semibold ring-1 ring-grafite/5 transition-colors duration-300 hover:text-white hover:ring-amarelo"
                  >
                    <span className="bg-amarelo flex size-7 items-center justify-center rounded-full transition-colors duration-300 group-hover/seg:bg-white">
                      <Icon className="text-grafite size-3.5" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={100} className="relative mx-auto aspect-square w-full max-w-xl">
            <CircleImage
              src={images.foto2}
              alt="Interior de mini mercado Tiquin"
              className="absolute top-0 left-0 w-[58%]"
            />
            <CircleImage
              src={images.foto3}
              alt="Produtos organizados nas prateleiras"
              className="absolute top-[22%] right-0 w-[46%]"
            />
            <CircleImage
              src={images.foto4}
              alt="Detalhe da loja Tiquin"
              className="absolute bottom-0 left-[16%] w-[44%]"
            />
            <span className="bg-amarelo animate-float absolute right-[14%] bottom-[8%] size-16 rounded-full" />
            <span className="bg-grafite absolute top-[6%] right-[20%] size-6 rounded-full" />
          </Reveal>
        </div>
      </Section>

      {/* 3 — Por que ter um mercado Tiquin */}
      <Section className="pt-0 sm:pt-0">
        <SectionHeading
          tag="Por que ter um Tiquin"
          title={
            <>
              Mais conforto para quem usa.
              <br />
              Mais valor para o espaço.
            </>
          }
          description="Seja no meio do expediente, no intervalo de um plantão ou na deprê de domingo à noite, o que você precisa fica a poucos passos. Simples assim, todos os dias, 24h por dia."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          <Reveal className="relative min-h-80 overflow-hidden rounded-[2.5rem] sm:col-span-2 lg:col-span-1 lg:row-span-2">
            <Image
              src={images.foto5}
              alt="Entrada de madeira do mini mercado no condomínio"
              fill
              // zoom de 150% → pede uma versão 1,5× maior
              sizes="(min-width: 1024px) 50vw, 150vw"
              className="origin-[58%_55%] scale-150 object-cover object-[58%_55%]"
            />
            <div className="from-grafite/90 absolute inset-0 bg-linear-to-t to-transparent" />
            <p className="font-heading text-creme absolute inset-x-0 bottom-0 p-8 text-3xl leading-tight font-extrabold">
              Conforto de ter tudo <span className="text-amarelo">a poucos passos</span> de casa.
            </p>
          </Reveal>
          {reasons.map((reason, i) => (
            // O Reveal cuida só da entrada; o hover fica no card interno (para a transição funcionar)
            <Reveal key={reason.title} delay={i * 90} className="flex">
              <div className="bg-card group hover:bg-grafite hover:text-creme flex flex-1 flex-col rounded-[2.5rem] p-8 ring-1 ring-grafite/5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-grafite/20 motion-reduce:hover:translate-y-0">
                <span className="bg-amarelo font-heading flex size-12 items-center justify-center rounded-full text-lg font-extrabold transition-transform duration-300 group-hover:scale-110">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 text-2xl font-extrabold">{reason.title}</h3>
                <p className="text-muted-foreground group-hover:text-creme/70 mt-2 leading-relaxed transition-colors duration-300">
                  {reason.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* 4 — Nossos diferenciais */}
      <Differentials />

      {/* 5 — Perguntas frequentes */}
      <Faq />

      {/* menos espaço acima: o FAQ já tem bastante espaço embaixo */}
      <CtaBanner
        className="pt-4 sm:pt-6"
        title="Tenha um tiquin de tudo. Pertinho de você."
        description="Converse com a nossa equipe. É rápido, sem compromisso e sem custo. Do primeiro contato até a loja aberta, a gente cuida de tudo."
      >
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={ctaVariants({ variant: "dark", size: "lg" })}
        >
          Falar no WhatsApp
          <ArrowRight className="transition-transform group-hover/cta:translate-x-1" />
        </a>
        <Link href="/como-funciona" className={ctaVariants({ variant: "outline", size: "lg" })}>
          Como funciona
        </Link>
      </CtaBanner>
    </>
  );
}
