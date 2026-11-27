import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

import { CheeseHoles } from "@/components/brand/cheese-holes";
import { Logo } from "@/components/brand/logo";
import { navLinks, siteConfig, whatsappLink } from "@/config/site";

import { CurrentYear } from "./current-year";

const socials = [
  { href: siteConfig.social.linkedin, label: "LinkedIn", icon: FaLinkedinIn },
  { href: siteConfig.social.instagram, label: "Instagram", icon: FaInstagram },
  { href: whatsappLink(), label: "WhatsApp", icon: FaWhatsapp },
];

const heading = "text-amarelo text-xs font-bold tracking-[0.2em] uppercase";

export function Footer() {
  const { contact } = siteConfig;

  return (
    <footer className="bg-grafite text-creme relative overflow-hidden rounded-t-[2.5rem] pb-[calc(env(safe-area-inset-bottom,0px)+1.5rem)]">
      <CheeseHoles variant="corner" color="bg-amarelo/15" />

      {/* Desktop: três colunas (marca | navegação | contato). Tablet: marca em cima, navegação e contato lado a lado */}
      <div className="relative mx-auto grid max-w-7xl gap-10 px-6 pt-14 pb-12 sm:grid-cols-2 sm:px-10 lg:grid-cols-3 lg:gap-8">
        {/* Marca */}
        <div className="max-w-sm sm:col-span-2 lg:col-span-1">
          {/* Logo completo (imagem com slogan); maior para o slogan ficar legível */}
          <Logo tone="lightTagline" className="-ml-2 h-36" />
          <p className="text-creme/70 mt-2 text-[0.95rem] leading-relaxed">
            O mini mercado autônomo que leva comodidade, conforto e bem-estar para dentro do seu
            condomínio. Aberto 24h, sem custo para o condomínio.
          </p>
        </div>

        {/* Navegação */}
        <nav aria-label="Rodapé" className="lg:pl-16">
          <h2 className={heading}>Navegação</h2>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-creme/80 hover:text-amarelo transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contato + redes sociais */}
        <div>
          <h2 className={heading}>Contato</h2>
          <ul className="text-creme/80 mt-5 space-y-3">
            <li className="flex gap-3">
              <Phone className="text-amarelo mt-1 size-4 shrink-0" />
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="hover:text-amarelo transition-colors">
                {contact.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail className="text-amarelo mt-1 size-4 shrink-0" />
              <a href={`mailto:${contact.email}`} className="hover:text-amarelo break-all transition-colors">
                {contact.email}
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin className="text-amarelo mt-1 size-4 shrink-0" />
              <span>{contact.address}</span>
            </li>
          </ul>

          <ul className="mt-6 flex gap-2.5">
            {socials.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="hover:bg-amarelo hover:text-grafite flex size-10 items-center justify-center rounded-full bg-white/10 transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Faixa inferior: linha de ponta a ponta, conteúdo alinhado às colunas */}
      <div className="relative border-t border-white/10">
        <div className="text-creme/50 mx-auto flex max-w-7xl flex-col gap-2 px-6 pt-6 text-sm sm:flex-row sm:justify-between sm:px-10">
          <p>
            © <CurrentYear /> Tiquin Market. Todos os direitos reservados.
          </p>
          <p>
            Desenvolvido por{" "}
            <a
              href="https://dobrasites.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-creme/80 hover:text-amarelo font-semibold underline-offset-4 transition-colors hover:underline"
            >
              Dobra Sites
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
