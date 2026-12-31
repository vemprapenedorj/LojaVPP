import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site";

export function BrandLogo({ inverse = false }: { inverse?: boolean }) {
  return (
    <Link
      href="/"
      className={`inline-flex shrink-0 items-center justify-center transition-opacity hover:opacity-85 ${
        inverse
          ? "w-40 rounded-2xl bg-canvas p-3 shadow-sm"
          : "w-[3.75rem] md:w-[4.15rem] lg:w-[4.75rem]"
      }`}
      aria-label={`${SITE_CONFIG.name} - página inicial`}
    >
      <Image
        src="/images/vpp-store-logo.webp"
        alt={SITE_CONFIG.name}
        width={480}
        height={407}
        sizes={inverse ? "160px" : "(min-width: 1024px) 76px, 60px"}
        priority={!inverse}
        className="h-auto w-full"
      />
    </Link>
  );
}
