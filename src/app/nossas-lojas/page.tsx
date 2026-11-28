import {
  ArrowUpRight,
  Award,
  CalendarCheck,
  Refrigerator,
  ScanLine,
  Truck,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

import { CheeseHoles } from "@/components/brand/cheese-holes";
import { CircleImage } from "@/components/brand/circle-image";
import { ctaVariants } from "@/components/layout/cta-styles";
import { Reveal } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section-heading";
import { images, whatsappLink } from "@/config/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Nossas lojas",
  description:
    "Conheça as lojas Tiquin Market: equipamentos de qualidade, fornecedores selecionados e reposição frequente.",
};

// Círculo do tamanho da menor dimensão da célula (linha = 14rem / 16rem)
const circle =
  "aspect-square self-center justify-self-center rounded-full w-[min(100%,14rem)] sm:w-[min(100%,16rem)]";

// Tamanho que cada foto ocupa na grade (para o Next gerar a versão certa)
const oneCol = "(min-width: 1024px) 25vw, 50vw";
const twoCols = "(min-width: 1024px) 50vw, 100vw";

const gallery: { src: string; alt: string; className: string; imageClassName?: string; sizes?: string }[] = [
  {
    src: images.foto10,
    alt: "Loja Tiquin vista por dentro",
    className: "sm:col-span-2 sm:row-span-2 rounded-[2.5rem]",
    sizes: twoCols,
  },
  { src: images.foto4, alt: "Detalhe da loja Tiquin", className: circle },
  { src: images.foto9, alt: "Prateleiras organizadas e abastecidas", className: "rounded-[2rem]" },
  {
    src: images.foto5,
    alt: "Entrada de madeira do mini mercado",
    className: "rounded-[2rem]",
    imageClassName: "origin-right object-right scale-125 group-hover:scale-130",
    // zoom de até 130% → versão maior
    sizes: "(min-width: 1024px) 33vw, 65vw",
  },
  { src: images.foto3, alt: "Produtos nas prateleiras", className: circle },
  { src: images.foto1, alt: "Mini mercado Tiquin no condomínio", className: "sm:col-span-2 rounded-[2.5rem]", sizes: twoCols },
  { src: images.foto11, alt: "Ambiente da loja Tiquin", className: "rounded-[2rem]" },
  { src: images.foto7, alt: "Loja Tiquin em condomínio", className: "rounded-[2rem]" },
];

const restock = [
  {
    icon: CalendarCheck,
    title: "Reposições estratégicas",
    text: "Visitas programadas de acordo com o giro individual de cada loja, quantas vezes forem necessárias. Comodidade e abastecimento de verdade.",
  },
  {
    icon: ScanLine,
    title: "Estoque em tempo real",
    text: "Não precisamos ir até a loja para saber o que repor. O sistema avisa o que está acabando em cada loja antes que falte. Você não fica na mão.",
  },
  {
    icon: Truck,
    title: "Validade sob controle",
    text: "Nossa equipe faz auditoria da validade dos produtos. Itens próximos do vencimento e vencidos são retirados na reposição.",
  },
];

const quality = [
  {
    icon: Refrigerator,
    title: "Equipamentos de linhas profissionais",
    text: "Geladeiras, freezers, gôndolas e qualquer outro equipamento é pensado para entregar o melhor. Marcas confiáveis e tecnologia que atende.",
  },
  {
    icon: ScanLine,
    title: "Autoatendimento moderno e prático",
    text: "Totem intuitivo, rápido e seguro. Com pagamento por cartões, tickets e Pix.",
  },
  {
    icon: Award,
    title: "Fornecedores selecionados",
    text: "Marcas líderes e parceiros locais, escolhidos por qualidade, procedência e preço justo.",
  },
];

export default function NossasLojasPage() {
  return (
    <>
      <PageHero
        size="compact"
        tag="Nossas lojas"
        title={
          <>
            Lojas que dão <span className="text-amarelo">gosto</span> de visitar
          </>
        }
        description="Ambientes bem iluminados, organizados e abastecidos, com o mix certo para cada condomínio."
        image={images.foto9}
        imageAlt="Loja Tiquin organizada e abastecida"
      >
        <Link href="/contato" className={ctaVariants({ size: "lg" })}>
          Quero uma loja no meu condomínio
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

      {/* Mídia */}
      <Section>
        <SectionHeading
          tag="Galeria"
          title="Um pouco de nossas lojas"
          description="Cada projeto é único! Formatos diferentes, o mesmo jeito de cuidar. Seja em um condomínio, um hospital, empresa, academia ou qualquer outro lugar, cada loja é pensada para o seu espaço, mas todas com o padrão Tiquin: mix personalizado, prateleira sempre cheia, boa estrutura, com tudo limpo e organizado."
        />
        <div className="mt-14 grid auto-rows-[14rem] grid-cols-2 gap-3 sm:auto-rows-[16rem] lg:grid-cols-4">
          {gallery.map((item, i) => (
            <Reveal
              key={item.alt}
              delay={(i % 4) * 80}
              className={cn("group relative overflow-hidden", item.className)}
            >
              <Image
                src={item.src}
                alt={item.alt}
                fill
                sizes={item.sizes ?? oneCol}
                className={cn(
                  "object-cover transition-transform duration-700 group-hover:scale-105",
                  item.imageClassName
                )}
              />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Reposição frequente */}
      <Section className="pt-0 sm:pt-0">
        <div className="bg-card grid items-center gap-12 rounded-[2.5rem] p-6 ring-1 ring-grafite/5 sm:p-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              tag="Reposição frequente"
              title="Prateleira cheia, sempre"
              description="Do sistema que avisa o que está acabando à equipe que abastece, tudo funciona para nada faltar. Reposição certa e prateleira cheia para quem vai a uma loja Tiquin sempre encontrar o que quer."
            />
            <ul className="mt-10 space-y-3">
              {restock.map(({ icon: Icon, title, text }, i) => (
                // O Reveal cuida só da entrada; o hover fica na pílula interna
                <Reveal as="li" key={title} delay={i * 100} className="flex">
                  {/* Hover: fundo do card fica amarelo de uma vez + leve deslize para a direita */}
                  <div className="group/rs bg-creme hover:bg-amarelo flex flex-1 items-center gap-4 rounded-[1.75rem] p-2 pr-5 sm:rounded-full sm:pr-6 transition-all duration-300 ease-out hover:translate-x-1.5 motion-reduce:hover:translate-x-0">
                    <span className="bg-grafite text-amarelo flex size-14 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover/rs:scale-105">
                      <Icon className="size-6" />
                    </span>
                    <span>
                      <span className="block font-extrabold">{title}</span>
                      <span className="text-muted-foreground group-hover/rs:text-grafite/80 block text-sm transition-colors duration-300">
                        {text}
                      </span>
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
          <Reveal delay={150} className="relative mx-auto w-full max-w-md">
            <CircleImage
              src={images.foto8}
              alt="Prateleira abastecida com chocolates"
              imageClassName="origin-[45%_52%] scale-100 object-[45%_52%]"
              sizes="(min-width: 1024px) 28rem, 100vw"
            />
            <span className="bg-amarelo animate-float absolute -top-2 right-6 size-20 rounded-full" />
            <span className="bg-grafite absolute bottom-6 -left-2 size-8 rounded-full" />
          </Reveal>
        </div>
      </Section>

      {/* Qualidade */}
      <Section className="pt-0 sm:pt-0">
        <SectionHeading
          align="center"
          tag="Qualidade"
          title="Equipamentos e fornecedores de primeira"
          description="Investimos no que faz diferença na hora da compra e na conservação dos produtos. Não negociamos qualidade e sabemos que quem vai às nossas lojas espera isso de um minimercado."
        />
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {quality.map(({ icon: Icon, title, text }, i) => (
            // O Reveal cuida só da entrada; o hover fica no card interno (para a transição funcionar)
            <Reveal as="li" key={title} delay={i * 80} className="flex">
              <div className="bg-card hover:bg-grafite hover:text-creme group flex-1 rounded-[2rem] p-7 ring-1 ring-grafite/5 transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-xl hover:shadow-grafite/20 motion-reduce:hover:translate-y-0">
                <span className="bg-amarelo flex size-14 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110">
                  <Icon className="text-grafite size-6" />
                </span>
                <h3 className="mt-6 text-xl font-extrabold">{title}</h3>
                <p className="text-muted-foreground group-hover:text-creme/70 mt-2 leading-relaxed transition-colors duration-300">
                  {text}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* CTA — canal direto para pedir produtos */}
      <Section className="pt-4 sm:pt-6">
        <Reveal className="bg-amarelo relative overflow-hidden rounded-[2.5rem] px-6 py-14 sm:px-14 sm:py-20">
          <CheeseHoles color="bg-amarelo-dark/50" />
          <div className="relative grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 className="text-4xl leading-[1] font-extrabold uppercase sm:text-5xl lg:text-6xl">
                Sentiu falta
                <br />
                de algum produto?
              </h2>
              <p className="text-grafite/80 mt-5 text-lg leading-relaxed">
                Os moradores, funcionários e consumidores em geral das lojas têm um canal direto de
                comunicação com a equipe Tiquin para dar sugestões de produtos e tirar dúvidas. O mix
                evolui junto da preferência de quem consome.
              </p>
              <a
                href={whatsappLink("Olá! Gostaria de sugerir um produto para a loja Tiquin.")}
                target="_blank"
                rel="noopener noreferrer"
                className={`${ctaVariants({ variant: "dark", size: "lg" })} mt-8`}
              >
                <FaWhatsapp />
                Converse com a nossa equipe
              </a>
            </div>

            {/* Conversa ilustrativa */}
            <div aria-hidden className="bg-creme mx-auto w-full max-w-sm rounded-[2rem] p-5 shadow-2xl shadow-grafite/20">
              <div className="flex items-center gap-3 border-b border-grafite/10 pb-4">
                {/* foto de perfil da Tiquin, circular como no WhatsApp */}
                <Image
                  src="/foto-de-perfil.png"
                  alt=""
                  width={40}
                  height={40}
                  className="size-10 rounded-full object-cover"
                />
                <span>
                  <span className="block font-bold">Tiquin Market</span>
                  <span className="text-muted-foreground block text-xs">online</span>
                </span>
              </div>
              <div className="mt-4 flex flex-col gap-2 text-sm">
                <p className="bg-grafite text-creme max-w-[80%] self-end rounded-2xl rounded-br-md px-4 py-2.5">
                  Oi! Vocês podem trazer leite sem lactose? 🥛
                </p>
                <p className="bg-card max-w-[80%] rounded-2xl rounded-bl-md px-4 py-2.5 ring-1 ring-grafite/5">
                  Claro! Já incluímos na próxima reposição 😉
                </p>
                <p className="bg-grafite text-creme max-w-[80%] self-end rounded-2xl rounded-br-md px-4 py-2.5">
                  Perfeito, obrigado!
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
