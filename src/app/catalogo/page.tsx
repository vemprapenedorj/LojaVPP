import type { Metadata } from "next";
import { CatalogClient } from "@/components/catalog/catalog-client";
import { categories, products } from "@/data/products";
import { SITE_CONFIG } from "@/lib/site";
import type { ProductCategory } from "@/types/product";

export const metadata: Metadata = {
  title: "Catálogo",
  description: `Explore vestidos, blusas, alfaiataria, saias, macacões e semijoias na ${SITE_CONFIG.name}.`,
};

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string | string[] }>;
}) {
  const { categoria } = await searchParams;
  const categoryValue = Array.isArray(categoria) ? categoria[0] : categoria;
  const initialCategory = categories.includes(categoryValue as ProductCategory)
    ? (categoryValue as ProductCategory)
    : undefined;

  return (
    <div className="shell section-space">
      <div className="max-w-2xl">
        <p className="eyebrow">Coleção completa</p>
        <h1 className="section-title mt-2.5">
          Peças para viver e{" "}
          <span className="italic text-primary">repetir</span>
        </h1>
        <p className="mt-4 text-[0.97rem] leading-7 text-body md:text-base md:leading-8">
          Filtre por categoria ou busque por tecido, cor ou estilo — depois é só
          chamar no WhatsApp com sua seleção pronta.
        </p>
      </div>
      <CatalogClient products={products} initialCategory={initialCategory} />
    </div>
  );
}
