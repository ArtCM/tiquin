import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Camera,
  Check,
  ClipboardList,
  KeyRound,
  ShieldCheck,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

import { CheeseHoles } from "@/components/brand/cheese-holes";
import { CircleImage } from "@/components/brand/circle-image";
import { ctaVariants } from "@/components/layout/cta-styles";
import { ProjectCtaLink } from "@/components/layout/project-cta-link";
import { Reveal } from "@/components/motion/reveal";
import { CtaBanner } from "@/components/sections/cta-banner";
import { PageHero } from "@/components/sections/page-hero";
import { Section, SectionHeading } from "@/components/sections/section-heading";
import { Stats } from "@/components/sections/stats";
import { images, whatsappLink } from "@/config/site";

export const metadata: Metadata = {
  title: "Vantagens",
  description:
    "Minimercado completo no seu espaço sem custo, sem preocupação com perdas e com reposição frequente. Veja as vantagens do Tiquin Market.",
};

const advantages = [
  "Nenhum custo de implantação ou operação",
  "Projeto personalizado para o espaço disponível",
  "Funcionamento 24 horas, 7 dias por semana",
  "Valorização do imóvel e da instituição",
  "Aumenta a preferência do público pelo seu espaço",
  "Sem funcionários para gerenciar",
  "Limpeza e manutenção por nossa conta",
  "Mix de produtos adaptado ao público",
  "Pagamento prático por cartão, VA, VR e Pix",
  "Atendimento direto e rápido pelo WhatsApp",
];

const security = [
  { icon: Camera, title: "Câmeras 24h", text: "Monitoramento contínuo de toda a loja." },
  { icon: KeyRound, title: "Acesso controlado", text: "Utiliza a loja somente quem tem acesso ao espaço." },
  { icon: ClipboardList, title: "Inventário frequente", text: "Conferência do estoque a cada reposição." },
  { icon: ShieldCheck, title: "Risco é nosso", text: "Perdas e furtos não geram custo para quem contrata." },
];

export default function VantagensPage() {
  return (
    <>
      <PageHero
        size="compact"
        tag="Vantagens"
        title={
          <>
            Um minimercado completo e <span className="text-amarelo">zero</span> preocupações
          </>
        }
        description="Seu espaço ganha um serviço valorizado por quem usa, sem você investir nada, sem contratar ninguém e sem assumir riscos."
        image={images.foto7}
        imageAlt="Mini mercado Tiquin em condomínio"
      >
        <ProjectCtaLink segment="condominio" className={ctaVariants({ size: "lg" })}>
          Solicite seu projeto sem custo
          <ArrowUpRight className="transition-transform group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
        </ProjectCtaLink>
        <Link href="/como-funciona" className={ctaVariants({ variant: "glass", size: "lg" })}>
          Veja como funciona
        </Link>
      </PageHero>

      {/* Lista de vantagens */}
      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeading
            className="lg:sticky lg:top-32 lg:self-start"
            tag="Vantagens"
            title="Tudo o que você ganha com uma loja Tiquin"
            description="Síndicos, administradoras, empresários e gerentes escolhem a Tiquin porque o minimercado se monta rápido, funciona sem dar trabalho algum e oferece conveniência real para quem usa."
          />
          <ul className="grid gap-3 sm:grid-cols-2">
            {advantages.map((item, i) => (
              // O Reveal cuida só da entrada; o hover fica no card interno (para as transições não brigarem)
              <Reveal as="li" key={item} delay={i * 60} className="flex">
                {/* Hover: fundo do card fica amarelo de uma vez; bolinha do ✓ fica branca */}
                <div className="group/adv bg-card hover:bg-amarelo hover:ring-amarelo flex flex-1 items-start gap-4 rounded-[1.75rem] p-5 ring-1 ring-grafite/5 transition-colors duration-300">
                  <span className="bg-amarelo flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 group-hover/adv:bg-white">
                    <Check className="size-4" strokeWidth={3} />
                  </span>
                  <span className="pt-1.5 font-semibold">{item}</span>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Section>

      {/* Dados */}
      <Section className="pt-0 sm:pt-0">
        <div className="bg-grafite text-creme relative overflow-hidden rounded-[2.5rem] px-6 py-16 sm:px-12 sm:py-20">
          <CheeseHoles variant="corner" color="bg-amarelo/15" />
          <div className="relative">
            <SectionHeading
              tone="dark"
              tag="Em números"
              title={
                <>
                  Estrutura <span className="text-amarelo">completa</span>
                </>
              }
            />
            <div className="mt-12">
              <Stats />
            </div>
          </div>
        </div>
      </Section>

      {/* Zero preocupações com perdas e furtos */}
      <Section className="pt-0 sm:pt-0">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-md">
            <CircleImage
              src={images.foto8}
              alt="Chocolates organizados na prateleira"
              imageClassName="origin-[45%_52%] scale-160 object-[45%_52%]"
              // zoom de 160% → pede uma versão maior da foto para não perder nitidez
              sizes="(min-width: 1024px) 45rem, 160vw"
            />
            <div className="bg-amarelo absolute -right-2 bottom-6 flex items-center gap-3 rounded-full py-3 pr-6 pl-3 shadow-xl sm:-right-8">
              <span className="bg-grafite text-amarelo flex size-11 items-center justify-center rounded-full">
                <BadgeCheck className="size-6" />
              </span>
              <span className="font-heading text-lg leading-tight font-extrabold">
                R$ 0 de prejuízo
                <span className="block text-sm font-semibold">para quem contrata</span>
              </span>
            </div>
            <span className="bg-grafite absolute top-4 left-2 size-10 rounded-full" />
          </Reveal>

          <div>
            <SectionHeading
              tag="Segurança"
              title="Zero preocupações com perdas e furtos"
              description="A Tiquin assume toda a responsabilidade pela loja. Investimos em tecnologia e processos para que a operação seja segura e, se algo acontecer, o prejuízo é nosso."
            />
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {security.map(({ icon: Icon, title, text }, i) => (
                // Mesmo efeito dos cards de vantagens: fundo fica amarelo de uma vez
                <Reveal as="li" key={title} delay={i * 80} className="flex">
                  <div className="group/sec bg-card hover:bg-amarelo hover:ring-amarelo flex-1 rounded-[1.75rem] p-5 ring-1 ring-grafite/5 transition-colors duration-300">
                    {/* ícone e texto escurecem no hover para não sumirem no amarelo */}
                    <Icon className="text-amarelo-dark group-hover/sec:text-grafite size-6 transition-colors duration-300" />
                    <h3 className="mt-3 font-extrabold">{title}</h3>
                    <p className="text-muted-foreground group-hover/sec:text-grafite/80 mt-1 text-sm leading-relaxed transition-colors duration-300">
                      {text}
                    </p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <CtaBanner
        className="pt-0 sm:pt-0"
        title="Seu condomínio pode ser o próximo!"
        description="Um minimercado 24h a poucos passos é o tipo de coisa que as pessoas usam todo dia e realmente facilita a rotina. Peça o seu projeto sem custo."
      >
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className={ctaVariants({ variant: "dark", size: "lg" })}
        >
          <FaWhatsapp />
          Falar no WhatsApp
        </a>
        <Link href="/nossas-lojas" className={ctaVariants({ variant: "outline", size: "lg" })}>
          Conheça nossas lojas
          <ArrowRight className="transition-transform group-hover/cta:translate-x-1" />
        </Link>
      </CtaBanner>
    </>
  );
}
