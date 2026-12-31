"use client";

import { MagnifyingGlass, SlidersHorizontal, X } from "@phosphor-icons/react";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/product-card";
import { categories } from "@/data/products";
import type { Product, ProductCategory } from "@/types/product";

type SortOption = "featured" | "price-asc" | "price-desc" | "name";

export function CatalogClient({
  products,
  initialCategory,
}: {
  products: Product[];
  initialCategory?: ProductCategory;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<ProductCategory | "Todos">(
    initialCategory ?? "Todos",
  );
  const [sort, setSort] = useState<SortOption>("featured");

  const filteredProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");
    const filtered = products.filter((product) => {
      const matchesCategory = category === "Todos" || product.category === category;
      const matchesQuery =
        !normalizedQuery ||
        [product.name, product.category, product.description, product.material].some(
          (value) => value.toLocaleLowerCase("pt-BR").includes(normalizedQuery),
        );
      return matchesCategory && matchesQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "name") return a.name.localeCompare(b.name, "pt-BR");
      return Number(b.featured) - Number(a.featured);
    });
  }, [category, products, query, sort]);

  return (
    <>
      <div
        id="busca-catalogo"
        className="scroll-mt-24 mt-8 rounded-2xl border border-border bg-surface p-3.5 sm:mt-10 sm:p-5"
      >
        <div className="grid gap-3 md:grid-cols-[1fr_auto] md:items-center">
          <label className="relative block">
            <span className="sr-only">Buscar no catálogo</span>
            <MagnifyingGlass
              size={20}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            {/* text-base (16px) no mobile evita zoom automático no iOS Safari */}
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar peça, tecido ou cor..."
              className={`h-12 w-full rounded-full border border-border bg-canvas pl-11 text-base text-ink outline-none transition placeholder:text-muted focus:border-primary md:text-sm ${
                query ? "pr-11" : "pr-5"
              }`}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Limpar busca"
                className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition hover:bg-surface-muted hover:text-ink"
              >
                <X size={16} />
              </button>
            )}
          </label>

          <label className="relative flex items-center gap-2">
            <SlidersHorizontal size={19} className="shrink-0 text-primary" aria-hidden="true" />
            <span className="sr-only">Ordenar produtos</span>
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortOption)}
              className="h-12 w-full rounded-full border border-border bg-canvas px-4 text-base font-semibold text-ink outline-none focus:border-primary md:w-52 md:text-sm"
            >
              <option value="featured">Destaques primeiro</option>
              <option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option>
              <option value="name">Ordem alfabética</option>
            </select>
          </label>
        </div>

        {/* Scroll horizontal confortável no polegar com borda suave à direita */}
        <div className="relative mt-4">
          <div
            className="no-scrollbar flex gap-2 overflow-x-auto pb-1 pr-6"
            aria-label="Filtrar por categoria"
          >
            {["Todos", ...categories].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item as ProductCategory | "Todos")}
                className={`min-h-11 shrink-0 rounded-full border px-4 text-sm font-semibold transition active:scale-[0.98] sm:px-5 ${
                  category === item
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-canvas text-body hover:border-primary hover:text-primary"
                }`}
                aria-pressed={category === item}
              >
                {item}
              </button>
            ))}
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-surface to-transparent md:hidden"
          />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 sm:mt-8">
        <p className="text-sm text-muted" aria-live="polite">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "peça encontrada" : "peças encontradas"}
        </p>
        {(category !== "Todos" || query) && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Todos");
            }}
            className="min-h-11 text-xs font-bold text-primary underline-offset-4 hover:underline"
          >
            Limpar filtros
          </button>
        )}
      </div>

      {filteredProducts.length ? (
        <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-5 rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
          <h2 className="font-display text-3xl font-semibold text-ink">
            Nenhuma peça encontrada
          </h2>
          <p className="mt-3 text-sm text-body">
            Tente remover um filtro ou buscar por outro termo como vestido, linho ou dourado.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setCategory("Todos");
            }}
            className="btn-secondary mt-6 inline-flex"
          >
            Ver toda a coleção
          </button>
        </div>
      )}
    </>
  );
}
