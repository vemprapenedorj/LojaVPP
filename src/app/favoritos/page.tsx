import type { Metadata } from "next";
import { FavoritesView } from "@/components/favorites/favorites-view";
import { products } from "@/data/products";
import { SITE_CONFIG } from "@/lib/site";

export const metadata: Metadata = {
  title: "Favoritos",
  description: `Reveja as peças que você guardou na ${SITE_CONFIG.name}.`,
  robots: { index: false, follow: true },
};

export default function FavoritesPage() {
  return (
    <div className="shell section-space">
      <div className="mb-8 md:mb-10">
        <p className="eyebrow">Sua curadoria</p>
        <h1 className="section-title mt-2.5">Favoritos</h1>
        <p className="mt-3 max-w-xl text-sm leading-7 text-body md:text-base">
          Reúna aqui as peças que chamaram sua atenção antes de decidir.
        </p>
      </div>
      <FavoritesView products={products} />
    </div>
  );
}
