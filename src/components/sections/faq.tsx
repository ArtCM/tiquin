"use client";

import { Plus } from "lucide-react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

import { CircleImage } from "@/components/brand/circle-image";
import { Tag } from "@/components/brand/tag";
import { ctaVariants } from "@/components/layout/cta-styles";
import { Reveal } from "@/components/motion/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { images, whatsappLink } from "@/config/site";

const faqs = [
  {
    q: "Quanto custa para o condomínio ter um Tiquin Market?",
    a: "Nada. O projeto, os equipamentos, a montagem, os produtos e a operação são por conta da Tiquin. O condomínio só disponibiliza o espaço e um ponto de energia.",
  },
  {
    q: "Qual o espaço mínimo necessário?",
    a: "Adaptamos o projeto ao espaço disponível. Em geral, a partir de 6 m² já é possível montar uma loja completa com geladeiras, gôndolas e totem de autoatendimento.",
  },
  {
    q: "Como os moradores pagam pelas compras?",
    a: "No totem de autoatendimento: o morador escaneia os produtos e paga com cartão de crédito, débito ou Pix. Todo o processo leva poucos segundos.",
  },
  {
    q: "E se houver perdas ou furtos?",
    a: "A responsabilidade é nossa. A loja conta com câmeras e controle de acesso, e eventuais perdas não geram nenhum custo para o condomínio.",
  },
  {
    q: "Com que frequência os produtos são repostos?",
    a: "Monitoramos o estoque em tempo real. A reposição acontece de forma programada, várias vezes por semana, conforme o consumo de cada loja.",
  },
  {
    q: "Os moradores podem pedir produtos específicos?",
    a: "Sim! Temos um canal direto pelo WhatsApp para sugestões. O mix é ajustado continuamente de acordo com as preferências do condomínio.",
  },
];

export function Faq() {
  return (
    <section className="px-4 py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
        <Reveal className="lg:sticky lg:top-32 lg:self-start">
          <Tag>Perguntas frequentes</Tag>
          <h2 className="mt-5 text-4xl leading-[1] font-extrabold uppercase sm:text-5xl lg:text-6xl">
            Ficou com alguma dúvida?
          </h2>
          <p className="text-muted-foreground mt-5 text-lg leading-relaxed">
            Separamos as perguntas mais comuns de síndicos e administradoras. Não encontrou a sua?
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className={ctaVariants({ variant: "dark" })}
            >
              Pergunte no WhatsApp
            </a>
            <Link href="/contato" className={ctaVariants({ variant: "outline" })}>
              Fale com a gente
            </Link>
          </div>

          {/* Ilustração: foto em círculo + "queijo" com "?" (referência ao Q do logo) + balão de conversa.
              Só no desktop, onde sobra espaço ao lado das perguntas. */}
          <div aria-hidden className="relative mt-12 hidden h-72 w-full max-w-sm lg:block">
            <CircleImage
              src={images.foto11}
              alt=""
              sizes="15rem"
              className="absolute top-0 left-0 w-60"
              imageClassName="object-[50%_45%]"
            />

            <div className="bg-amarelo animate-float absolute top-4 right-2 flex size-32 items-center justify-center rounded-full shadow-xl shadow-amarelo/30">
              <span className="absolute top-5 left-6 size-4 rounded-full bg-[#f08c10]" />
              <span className="absolute right-6 bottom-7 size-6 rounded-full bg-[#f08c10]" />
              <span className="absolute top-9 right-8 size-2.5 rounded-full bg-[#f08c10]" />
              <span className="font-heading text-grafite relative text-7xl leading-none font-extrabold">?</span>
            </div>

            <div className="bg-card absolute right-0 bottom-2 flex items-center gap-3 rounded-2xl rounded-bl-sm py-3 pr-5 pl-3 shadow-xl ring-1 shadow-grafite/10 ring-grafite/5">
              <span className="flex size-9 items-center justify-center rounded-full bg-[#25d366] text-white">
                <FaWhatsapp className="size-5" />
              </span>
              <span className="text-sm leading-tight">
                <span className="block font-extrabold">Respondemos rápido</span>
                <span className="text-muted-foreground">é só chamar no WhatsApp</span>
              </span>
            </div>

            <span className="bg-grafite absolute top-1 left-56 size-4 rounded-full" />
          </div>
        </Reveal>

        <Accordion className="gap-3" defaultValue={[0]}>
          {faqs.map((item, i) => (
            <AccordionItem
              key={item.q}
              value={i}
              className="bg-card data-open:bg-grafite data-open:text-creme rounded-[1.75rem] ring-1 ring-grafite/5 transition-colors duration-300 not-last:border-b-0"
            >
              <AccordionTrigger className="items-center gap-6 rounded-[1.75rem] px-6 py-5 text-lg font-bold hover:no-underline focus-visible:ring-amarelo/50 sm:px-8 sm:py-6 **:data-[slot=accordion-trigger-icon]:hidden">
                {item.q}
                <span className="bg-amarelo text-grafite flex size-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-aria-expanded/accordion-trigger:rotate-45">
                  <Plus className="size-5" />
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-creme/75 px-6 pb-6 text-base leading-relaxed sm:px-8 sm:pb-8">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
