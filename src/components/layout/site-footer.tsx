import { InstagramLogo, MapPin, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { getInstagramUrl, SITE_CONFIG } from "@/lib/site";
import { buildDirectWhatsAppUrl } from "@/lib/whatsapp";

const footerGroups = [
  {
    title: "Explorar",
    links: [
      ["Coleção completa", "/catalogo"],
      ["Vestidos", "/catalogo?categoria=Vestidos"],
      ["Semijoias e acessórios", "/catalogo?categoria=Acessórios"],
      ["Favoritos", "/favoritos"],
      ["Carrinho", "/carrinho"],
    ],
  },
  {
    title: "Atendimento",
    links: [
      ["Como comprar", "/#como-comprar"],
      ["Dúvidas frequentes", "/#duvidas"],
      ["Cuidado e trocas", "/#beneficios"],
      ["Localização", "/#localizacao"],
    ],
  },
];

export function SiteFooter() {
  const instagramUrl = getInstagramUrl();
  const whatsappUrl = buildDirectWhatsAppUrl(
    `Olá, ${SITE_CONFIG.name}! Vim pelo rodapé do site e gostaria de falar com vocês.`,
  );

  return (
    <footer className="mt-auto bg-primary pb-20 text-white md:pb-0">
      <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1.15fr] md:py-16">
        <div className="max-w-sm">
          <BrandLogo inverse />
          <p className="mt-5 text-sm leading-7 text-white/75">
            Moda feminina leve, vestidos fluidos e semijoias escolhidas para
            acompanhar dias reais, praia e ocasiões especiais com charme sem
            complicação.
          </p>
        </div>

        {footerGroups.map((group) => (
          <div key={group.title}>
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/90">
              {group.title}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-white/75">
              {group.links.map(([label, href]) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-9 items-center transition hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-white/90">
            Contato
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2.5">
              <MapPin size={18} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden="true" />
              <a
                href={SITE_CONFIG.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                {SITE_CONFIG.addressLabel}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <WhatsappLogo size={18} className="mt-0.5 shrink-0 text-accent-soft" weight="fill" aria-hidden="true" />
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                WhatsApp: {SITE_CONFIG.whatsappDisplay}
              </a>
            </li>
            {instagramUrl && (
              <li className="flex items-start gap-2.5">
                <InstagramLogo size={18} className="mt-0.5 shrink-0 text-accent-soft" aria-hidden="true" />
                <a
                  href={instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white"
                >
                  @{SITE_CONFIG.instagramHandle}
                </a>
              </li>
            )}
            <li className="pt-1 text-xs leading-5 text-white/60">
              {SITE_CONFIG.openingHours}
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/15">
        <div className="shell flex flex-col gap-2 py-5 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. Todos os direitos reservados.
          </p>
          <p>{SITE_CONFIG.regionLabel} · Atendimento pelo WhatsApp</p>
        </div>
      </div>
    </footer>
  );
}
