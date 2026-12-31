import {
  ArrowLeft,
  CheckCircle,
  Ruler,
  ShieldCheck,
} from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product-card";
import { ProductPurchasePanel } from "@/components/product/product-purchase-panel";
import { getProductBySlug, products } from "@/data/products";
import { formatCurrency } from "@/lib/format";
import { getSiteUrl, SITE_CONFIG } from "@/lib/site";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image, width: 720, height: 960, alt: product.imageAlt }],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const relatedProducts = products
    .filter((item) => item.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 4);

  const siteUrl = getSiteUrl();
  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: `${siteUrl}${product.image}`,
    brand: { "@type": "Brand", name: SITE_CONFIG.name },
    offers: {
      "@type": "Offer",
      priceCurrency: "BRL",
      price: product.price,
      availability: "https://schema.org/InStock",
      url: `${siteUrl}/produto/${product.slug}`,
    },
  };

  return (
    <div className="pb-24 lg:pb-0">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(productSchema).replace(/</g, "\\u003c"),
        }}
      />
      <div className="shell py-6 md:py-10">
        <Link
          href="/catalogo"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary transition hover:text-primary-hover"
        >
          <ArrowLeft size={18} /> Voltar ao catálogo
        </Link>

        <div className="mt-4 grid gap-8 md:mt-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14">
          <div className="overflow-hidden rounded-[1.5rem] bg-surface-muted">
            <Image
              src={product.image}
              alt={product.imageAlt}
              width={720}
              height={960}
              priority
              sizes="(max-width: 1023px) 94vw, 52vw"
              className="aspect-[3/4] w-full object-cover object-[center_18%]"
            />
          </div>

          <div className="lg:py-4">
            <p className="eyebrow">{product.category}</p>
            <h1 className="mt-3 font-display text-[clamp(2.4rem,5.5vw,4.4rem)] font-medium leading-[0.95] tracking-[-0.03em] text-ink">
              {product.name}
            </h1>
            <div className="mt-4 flex items-center gap-3">
              <strong className="text-xl font-bold text-ink">
                {formatCurrency(product.price)}
              </strong>
              {product.originalPrice && (
                <span className="text-sm text-muted line-through">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
            </div>
            <p className="mt-5 max-w-xl text-[0.97rem] leading-7 text-body md:text-base md:leading-8">
              {product.description}
            </p>

            <ProductPurchasePanel product={product} />

            <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-2">
              <div className="flex gap-3">
                <Ruler size={22} className="shrink-0 text-primary" />
                <div>
                  <h2 className="text-sm font-bold text-ink">Material</h2>
                  <p className="mt-1 text-xs leading-5 text-muted">{product.material}</p>
                </div>
              </div>
              <div className="flex gap-3">
                <ShieldCheck size={22} className="shrink-0 text-primary" />
                <div>
                  <h2 className="text-sm font-bold text-ink">Compra assistida</h2>
                  <p className="mt-1 text-xs leading-5 text-muted">
                    Confirme medidas, entrega e pagamento no WhatsApp.
                  </p>
                </div>
              </div>
            </div>

            <ul className="mt-6 space-y-2.5 border-t border-border pt-6">
              {product.details.map((detail) => (
                <li key={detail} className="flex items-center gap-3 text-sm text-body">
                  <CheckCircle size={18} className="shrink-0 text-success" weight="fill" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <section className="section-space bg-surface" aria-labelledby="relacionados-title">
        <div className="shell">
          <p className="eyebrow">Continue explorando</p>
          <h2 id="relacionados-title" className="section-title mt-2.5">
            Você também pode{" "}
            <span className="italic text-primary">gostar</span>
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
