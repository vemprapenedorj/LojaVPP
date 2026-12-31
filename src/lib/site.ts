export const SITE_CONFIG = {
  /** Nome atual da loja — altere aqui ao definir a marca definitiva */
  name: "VPP Store",
  tagline: "Moda feminina leve, vestidos fluidos e semijoias",
  description:
    "Vestidos longos e midi, alfaiataria leve e semijoias escolhidas para vestir dias reais, praia e ocasiões especiais com conforto e atendimento pelo WhatsApp.",
  /** Cidade / região de atuação */
  city: "Penedo",
  state: "RJ",
  regionLabel: "Penedo, Itatiaia - RJ",
  addressLabel: "Penedo, Itatiaia - Rio de Janeiro",
  /** Telefone / WhatsApp formatado e apenas dígitos (DDI + DDD + número) */
  whatsappDisplay: "(24) 99208-7767",
  whatsappNumber: (
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "5524992087767"
  ).replace(/\D/g, ""),
  /** Quando tiver o @ oficial da loja, preencha aqui (ex.: "sua_loja"). Vazio oculta o link público. */
  instagramHandle: (process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE ?? "").replace(/^@/, "").trim(),
  /** Horário exibido no rodapé e na seção de contato */
  openingHours: "Seg. a Sáb., das 9h às 19h (atendimento pelo WhatsApp)",
  mapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Penedo%2C%20Itatiaia%20-%20RJ",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=Penedo%2C%20Itatiaia%20-%20RJ&output=embed",
} as const;

export function getInstagramUrl(): string | null {
  return SITE_CONFIG.instagramHandle
    ? `https://www.instagram.com/${SITE_CONFIG.instagramHandle}/`
    : null;
}

export function getSiteUrl(): string {
  const customUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (customUrl) {
    return customUrl.startsWith("http://") || customUrl.startsWith("https://")
      ? customUrl
      : `https://${customUrl}`;
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}
