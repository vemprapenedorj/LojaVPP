"use client";

import { ArrowUp, WhatsappLogo } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "@/lib/site";
import { buildDirectWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingActions() {
  const pathname = usePathname();
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Na página de produto, a barra inferior fixa já traz o botão de WhatsApp no mobile/tablet
  const isProductPage = pathname.startsWith("/produto/");

  useEffect(() => {
    const updateVisibility = () => {
      setShowBackToTop(window.scrollY > 680);
    };

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    return () => window.removeEventListener("scroll", updateVisibility);
  }, []);

  const scrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    setShowBackToTop(false);
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const whatsappUrl = buildDirectWhatsAppUrl(
    `Olá, ${SITE_CONFIG.name}! Vim pelo site e queria ajuda para escolher uma peça.`,
  );

  return (
    <aside
      className={`fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-3 z-30 flex flex-col items-end gap-2.5 sm:right-5 ${
        isProductPage ? "hidden lg:flex" : ""
      }`}
      aria-label="Ações rápidas"
    >
      {showBackToTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/95 text-primary shadow-[0_8px_22px_rgba(33,30,27,0.12)] backdrop-blur-sm transition duration-200 hover:-translate-y-0.5 hover:border-primary hover:bg-surface active:translate-y-0"
          aria-label="Voltar ao topo"
          title="Voltar ao topo"
        >
          <ArrowUp size={18} weight="bold" aria-hidden="true" />
        </button>
      )}

      {/* Botão discreto integrado à paleta Verde Floresta, sem competir com CTAs dos cards */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-primary text-white shadow-[0_10px_28px_rgba(23,62,54,0.3)] transition duration-200 hover:-translate-y-0.5 hover:bg-primary-hover active:translate-y-0 sm:h-13 sm:w-13"
        aria-label={`Conversar com ${SITE_CONFIG.name} pelo WhatsApp`}
        title="Falar pelo WhatsApp"
      >
        <WhatsappLogo size={24} weight="fill" aria-hidden="true" />
      </a>
    </aside>
  );
}
