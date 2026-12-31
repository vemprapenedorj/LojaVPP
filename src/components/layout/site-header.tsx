"use client";

import {
  Bag,
  Heart,
  InstagramLogo,
  List,
  MagnifyingGlass,
  WhatsappLogo,
  X,
} from "@phosphor-icons/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { useStore } from "@/components/providers/store-provider";
import { getInstagramUrl, SITE_CONFIG } from "@/lib/site";
import { buildDirectWhatsAppUrl } from "@/lib/whatsapp";

const navigation = [
  { href: "/", label: "Início" },
  { href: "/catalogo", label: "Catálogo" },
  { href: "/#semijoias", label: "Semijoias" },
  { href: "/#duvidas", label: "Dúvidas" },
  { href: "/#localizacao", label: "Contato" },
];

function UtilityLink({
  href,
  label,
  count,
  children,
  className = "",
}: {
  href: string;
  label: string;
  count?: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`icon-button relative ${className}`}
      aria-label={label}
    >
      {children}
      {!!count && (
        <span className="absolute right-0.5 top-0.5 flex min-h-[1.05rem] min-w-[1.05rem] items-center justify-center rounded-full bg-primary px-1 text-[0.6rem] font-bold leading-none text-white">
          {count}
        </span>
      )}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount, favorites } = useStore();
  const instagramUrl = getInstagramUrl();
  const whatsappUrl = buildDirectWhatsAppUrl();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  return (
    <>
      <div className="bg-primary text-white">
        <div className="shell flex min-h-9 items-center justify-center text-center sm:min-h-10">
          <p className="text-[0.68rem] font-medium tracking-[0.04em] sm:text-xs">
            <span className="sm:hidden">
              Atendimento direto pelo WhatsApp · {SITE_CONFIG.city}
            </span>
            <span className="hidden sm:inline">
              Vestidos fluidos, alfaiataria leve e semijoias · Pedidos pelo WhatsApp em {SITE_CONFIG.regionLabel}
            </span>
          </p>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border/80 bg-canvas/95 backdrop-blur-md">
        <div className="shell flex h-16 items-center justify-between gap-3 md:h-[4.5rem] lg:h-20">
          <BrandLogo />

          {/* Visível já no tablet retrato (md+) para aproveitar a largura sem forçar hambúrguer */}
          <nav
            className="hidden items-center gap-5 md:flex lg:gap-7"
            aria-label="Principal"
          >
            {navigation.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : item.href === "/catalogo" && pathname === "/catalogo";
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`nav-link whitespace-nowrap ${active ? "nav-link-active" : ""}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* mobile: Logo · Busca · Sacola · Menu (limpo e editorial, sem ícones neon) */}
          <div className="flex items-center gap-0.5 sm:gap-1">
            <UtilityLink href="/catalogo#busca-catalogo" label="Buscar produtos">
              <MagnifyingGlass size={21} aria-hidden="true" />
            </UtilityLink>
            <UtilityLink
              href="/favoritos"
              label={`${favorites.length} produtos favoritos`}
              count={favorites.length}
              className="hidden sm:inline-flex"
            >
              <Heart size={21} aria-hidden="true" />
            </UtilityLink>
            <UtilityLink
              href="/carrinho"
              label={`${cartCount} itens no carrinho`}
              count={cartCount}
            >
              <Bag size={21} aria-hidden="true" />
            </UtilityLink>
            {instagramUrl && (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-button hidden lg:inline-flex"
                aria-label={`Instagram de ${SITE_CONFIG.name}`}
              >
                <InstagramLogo size={21} aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              className="icon-button md:hidden"
              onClick={() => setIsOpen((open) => !open)}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
              aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
            >
              {isOpen ? <X size={23} /> : <List size={23} />}
            </button>
          </div>
        </div>

        {/* Drawer mobile */}
        {isOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-border bg-canvas px-4 pb-6 pt-2 shadow-[0_18px_40px_rgba(33,30,27,0.1)] md:hidden"
            aria-label="Principal mobile"
          >
            <div className="mx-auto flex max-w-xl flex-col">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className="flex min-h-12 items-center justify-between border-b border-border/70 py-3 font-display text-2xl font-medium text-ink transition hover:text-primary"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/favoritos"
                onClick={() => setIsOpen(false)}
                className="flex min-h-12 items-center justify-between border-b border-border/70 py-3 font-display text-2xl font-medium text-ink transition hover:text-primary"
              >
                <span>Favoritos</span>
                {favorites.length > 0 && (
                  <span className="rounded-full bg-primary-soft px-2.5 py-0.5 font-sans text-xs font-bold text-primary">
                    {favorites.length}
                  </span>
                )}
              </Link>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsOpen(false)}
                  className="btn-primary flex w-full gap-2"
                >
                  <WhatsappLogo size={20} weight="fill" aria-hidden="true" />
                  Chamar no WhatsApp
                </a>
                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="btn-secondary flex w-full gap-2"
                  >
                    <InstagramLogo size={20} aria-hidden="true" />
                    @{SITE_CONFIG.instagramHandle}
                  </a>
                )}
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}
