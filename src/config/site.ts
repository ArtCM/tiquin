// Dados centrais do site. Valores marcados com TODO são provisórios.

export const siteConfig = {
  name: "Tiquin Market",
  description:
    "Mini mercados autônomos para condomínios, empresas, hotéis e academias. Projeto sem custo, funcionamento 24h e reposição frequente.",
  url: "https://tiquinmarket.com.br", // TODO: confirmar domínio
  contact: {
    whatsapp: "5531990182777", // somente dígitos, com DDI
    phoneDisplay: "+55 (31) 99018-2777",
    email: "contato@tiquinmarket.com",
  },
  social: {
    instagram: "https://www.instagram.com/tiquinmarket/",
    linkedin: "https://www.linkedin.com/company/tiquin-market/",
  },
} as const;

export const navLinks = [
  { href: "/", label: "Início" },
  { href: "/como-funciona", label: "Como funciona" },
  { href: "/vantagens", label: "Vantagens" },
  { href: "/nossas-lojas", label: "Nossas lojas" },
  { href: "/contato", label: "Contato" },
] as const;

export function whatsappLink(
  message = "Olá! Gostaria de saber mais sobre o Tiquin Market."
) {
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

type Stat = {
  value: number;
  prefix: string;
  suffix: string;
  label: string;
  /** Texto fixo exibido no lugar do número animado */
  text?: string;
};

export const stats: Stat[] = [
  { value: 200, prefix: "+", suffix: "", label: "marcas parceiras" },
  { value: 24, prefix: "", suffix: "h", label: "todos os dias" },
  { value: 600, prefix: "+", suffix: "", label: "produtos no catálogo" },
  { value: 0, prefix: "", suffix: "", label: "custo para o contratante", text: "ZERO" },
];

export const images = {
  // Fotos das lojas (em /public)
  foto1: "/1.jpg",
  foto2: "/2.jpg",
  foto3: "/3.jpg",
  foto4: "/4.jpg",
  foto5: "/5.jpg",
  foto6: "/6.jpg",
  foto7: "/7.jpg",
  foto8: "/8.jpg",
  foto9: "/9.jpg",
  foto10: "/10.jpg",
  foto11: "/11.jpg",
  // TODO: trocar pela foto da seção "Pensado para quem usa" (Como funciona)
  comodidade: "/10.jpg",
} as const;
