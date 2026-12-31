"use client";

import { Bag, Check, Heart, WhatsappLogo } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";
import { useStore } from "@/components/providers/store-provider";
import { formatCurrency } from "@/lib/format";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import type { Product } from "@/types/product";

export function ProductPurchasePanel({ product }: { product: Product }) {
  const [size, setSize] = useState(product.sizes[0]);
  const [added, setAdded] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const { addToCart, isFavorite, toggleFavorite } = useStore();
  const favorite = isFavorite(product.id);
  const whatsappUrl = buildWhatsAppUrl(
    [{ productId: product.id, size, quantity: 1 }],
    [product],
  );

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      setShowStickyBar(rect.bottom < 72);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function handleAdd() {
    addToCart(product.id, size);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1600);
  }

  return (
    <>
      <div ref={panelRef} className="mt-7">
        <div>
          <div className="flex items-center justify-between gap-2">
            <p className="text-sm font-bold text-ink">Escolha o tamanho</p>
            {product.colors.length > 0 && (
              <span className="text-xs text-muted">
                Cores: {product.colors.join(" · ")}
              </span>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {product.sizes.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setSize(option)}
                className={`min-h-11 min-w-12 rounded-full border px-4 text-sm font-bold transition ${
                  size === option
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-surface text-body hover:border-primary"
                }`}
                aria-pressed={size === option}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-3 sm:grid-cols-[1fr_auto]">
          <button
            type="button"
            onClick={handleAdd}
            className="btn-primary flex gap-2 active:scale-[0.98]"
          >
            {added ? <Check size={20} weight="bold" /> : <Bag size={20} />}
            {added ? "Adicionado ao carrinho" : "Adicionar ao carrinho"}
          </button>
          <button
            type="button"
            onClick={() => toggleFavorite(product.id)}
            className="btn-secondary flex gap-2"
            aria-pressed={favorite}
            aria-label={favorite ? "Remover dos favoritos" : "Favoritar peça"}
          >
            <Heart size={20} weight={favorite ? "fill" : "regular"} />
            <span className="sm:sr-only">
              {favorite ? "Salvo nos favoritos" : "Favoritar"}
            </span>
          </button>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-success px-6 text-sm font-bold text-success transition hover:bg-success hover:text-white"
        >
          <WhatsappLogo size={21} weight="fill" />
          Pedir esta peça pelo WhatsApp
        </a>
        <p className="mt-3 text-center text-xs leading-5 text-muted">
          O tamanho escolhido ({size}) vai preenchido automaticamente na mensagem.
        </p>
      </div>

      {/* Barra fixa inferior de compra rápida para celular e tablet (< lg) */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-border bg-canvas/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_30px_rgba(33,30,27,0.1)] backdrop-blur-md transition-transform duration-300 lg:hidden ${
          showStickyBar ? "translate-y-0" : "translate-y-full pointer-events-none"
        }`}
        aria-hidden={!showStickyBar}
      >
        <div className="mx-auto flex max-w-xl items-center gap-2.5">
          <div className="min-w-0 shrink-0 pr-1">
            <p className="truncate text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-muted">
              Tam. {size}
            </p>
            <p className="text-base font-bold leading-tight text-ink">
              {formatCurrency(product.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            tabIndex={showStickyBar ? 0 : -1}
            className="btn-primary flex min-h-11 flex-1 gap-1.5 px-4 text-sm active:scale-[0.98]"
          >
            {added ? <Check size={18} weight="bold" /> : <Bag size={18} />}
            {added ? "Adicionado" : "Adicionar"}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={showStickyBar ? 0 : -1}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-success bg-surface text-success transition hover:bg-success hover:text-white"
            aria-label="Pedir pelo WhatsApp"
          >
            <WhatsappLogo size={22} weight="fill" />
          </a>
        </div>
      </div>
    </>
  );
}
