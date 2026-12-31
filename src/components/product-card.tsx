"use client";

import { Bag, Check, Heart } from "@phosphor-icons/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/components/providers/store-provider";
import { formatCurrency } from "@/lib/format";
import type { Product } from "@/types/product";

const COLOR_SWATCH: Record<string, string> = {
  "Sálvia": "#9AA38A",
  Areia: "#D8C9B4",
  Marfim: "#F4EFE6",
  "Rosa argila": "#E2BCB2",
  "Rosa suave": "#E6BFC0",
  Terracota: "#C9876C",
  "Café": "#5C4337",
  Preto: "#211E1B",
  Oliva: "#6F7454",
  Camel: "#B88C63",
  "Verde floresta": "#173E36",
  "Linho natural": "#DFD5C5",
  Dourado: "#C8A45D",
  "Pérola": "#F1ECE2",
};

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, isFavorite, toggleFavorite } = useStore();
  const [added, setAdded] = useState(false);
  const favorite = isFavorite(product.id);

  function handleAdd() {
    addToCart(product.id, product.sizes[0]);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1400);
  }

  return (
    <article className="product-card group flex h-full flex-col">
      <div className="relative overflow-hidden rounded-[0.65rem] bg-surface-muted">
        <Link href={`/produto/${product.slug}`} className="block">
          <Image
            src={product.image}
            alt={product.imageAlt}
            width={384}
            height={512}
            sizes="(max-width: 639px) 48vw, (max-width: 1023px) 32vw, 24vw"
            className="aspect-[3/4] w-full object-cover object-[center_18%] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          />
        </Link>

        {/* Selo posicionado na base esquerda da imagem para nunca cobrir o rosto da modelo no mobile */}
        {product.badge && (
          <span className="pointer-events-none absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full bg-surface/92 px-2.5 py-1 text-[0.62rem] font-bold uppercase tracking-[0.09em] text-primary shadow-sm backdrop-blur-sm sm:bottom-3 sm:left-3 sm:px-3 sm:text-[0.65rem]">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          className={`absolute right-2 top-2 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-surface/90 shadow-sm backdrop-blur-sm transition duration-200 hover:bg-surface sm:right-2.5 sm:top-2.5 sm:h-11 sm:w-11 ${
            favorite ? "text-accent" : "text-ink hover:text-primary"
          }`}
          aria-label={favorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}
          aria-pressed={favorite}
        >
          <Heart size={18} weight={favorite ? "fill" : "regular"} />
        </button>
      </div>

      <div className="flex flex-1 flex-col px-0.5 pb-0.5 pt-3.5 sm:px-1 sm:pb-1 sm:pt-4">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-[0.68rem] font-semibold uppercase tracking-[0.11em] text-muted">
            {product.category}
          </p>
          {product.colors.length > 0 && (
            <div className="flex shrink-0 items-center gap-1" aria-label={`Cores: ${product.colors.join(", ")}`}>
              {product.colors.slice(0, 3).map((color) => (
                <span
                  key={color}
                  title={color}
                  className="h-2.5 w-2.5 rounded-full border border-ink/15"
                  style={{ backgroundColor: COLOR_SWATCH[color] ?? "#D8CFC3" }}
                />
              ))}
            </div>
          )}
        </div>

        <Link href={`/produto/${product.slug}`} className="mt-1 block">
          <h3 className="line-clamp-2 text-[0.94rem] font-semibold leading-snug text-ink transition group-hover:text-primary sm:text-[0.98rem]">
            {product.name}
          </h3>
        </Link>

        <div className="mt-1.5 flex min-h-6 flex-wrap items-center gap-x-2 gap-y-0.5">
          <strong className="text-sm font-bold text-ink sm:text-[0.95rem]">
            {formatCurrency(product.price)}
          </strong>
          {product.originalPrice && (
            <span className="text-xs text-muted line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        <div className="mt-auto pt-3.5">
          <button
            type="button"
            onClick={handleAdd}
            className={`flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border px-2 text-xs font-bold transition duration-200 active:scale-[0.98] sm:gap-2 sm:px-4 sm:text-sm ${
              added
                ? "border-primary bg-primary text-white"
                : "border-primary/80 text-primary hover:bg-primary hover:text-white"
            }`}
          >
            {added ? <Check size={17} weight="bold" /> : <Bag size={17} />}
            {added ? "Adicionado" : "Adicionar"}
          </button>
        </div>
      </div>
    </article>
  );
}
