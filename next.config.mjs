// Config em JavaScript puro (não .ts): servidores sem o compilador nativo do Next
// (ex.: Hostinger, glibc antiga) não conseguem compilar um next.config.ts.

/** @type {import("next").NextConfig} */
const nextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Fotos provisórias do Unsplash — substituir pelas fotos reais das lojas em /public/images
    remotePatterns: [new URL("https://images.unsplash.com/**")],
  },
};

export default nextConfig;
