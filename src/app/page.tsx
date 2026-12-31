import {
  ArrowRight,
  ArrowSquareOut,
  ChatCircleDots,
  Heart,
  MapPin,
  Package,
  ShieldCheck,
  Sparkle,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import Link from "next/link";
import { FaqAccordion, type FaqItem } from "@/components/faq-accordion";
import { HomeMotion } from "@/components/motion/home-motion";
import { NewsletterForm } from "@/components/newsletter-form";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";
import { getSiteUrl, SITE_CONFIG } from "@/lib/site";
import { buildDirectWhatsAppUrl } from "@/lib/whatsapp";

const categoryCards = [
  {
    title: "Vestidos",
    subtitle: "Fluidez e movimento",
    image: "/images/vestido-verde.webp",
    alt: "Vestido midi verde sálvia de caimento leve",
    href: "/catalogo?categoria=Vestidos",
  },
  {
    title: "Alfaiataria",
    subtitle: "Leveza estruturada",
    image: "/images/blazer-camel.webp",
    alt: "Blazer camel alongado de alfaiataria leve",
    href: "/catalogo?categoria=Alfaiataria",
  },
  {
    title: "Essenciais",
    subtitle: "Para combinar sempre",
    image: "/images/blusa-marfim.webp",
    alt: "Blusa marfim de mangas bufantes",
    href: "/catalogo?categoria=Blusas",
  },
  {
    title: "Semijoias",
    subtitle: "O brilho delicado",
    image: "/images/cordao-camadas-salvia.webp",
    alt: "Cordão dourado em camadas com pedra verde sálvia",
    href: "/catalogo?categoria=Acessórios",
  },
];

const benefits = [
  {
    icon: Package,
    title: "Entrega combinada",
    text: "Prazo e frete confirmados com você antes de fechar.",
  },
  {
    icon: ShieldCheck,
    title: "Escolha acompanhada",
    text: "Ajudamos com caimento, medidas e combinações.",
  },
  {
    icon: Heart,
    title: "Troca descomplicada",
    text: "Regras explicadas de forma clara na conversa.",
  },
  {
    icon: ChatCircleDots,
    title: "Atendimento próximo",
    text: "Você fala direto com a loja pelo WhatsApp.",
  },
];

const faqItems: FaqItem[] = [
  {
    question: "Como faço para finalizar meu pedido?",
    answer:
      "Escolha suas peças e tamanhos no catálogo, adicione ao carrinho e toque em Finalizar no WhatsApp. A mensagem já vai montada com itens e valores para confirmarmos disponibilidade e entrega com você.",
  },
  {
    question: "Quais são as formas de pagamento?",
    answer:
      "Confirmamos as opções diretamente no atendimento pelo WhatsApp — trabalhamos com Pix e cartão, sempre com total transparência antes do envio.",
  },
  {
    question: "Vocês ajudam a escolher o tamanho certo?",
    answer:
      "Sim! Se ficar entre dois tamanhos ou quiser conferir o comprimento de um vestido, é só chamar no WhatsApp que enviamos as medidas da peça e dicas de caimento.",
  },
  {
    question: "Como funciona a entrega e a retirada?",
    answer:
      "Estamos em Penedo (Itatiaia - RJ) e combinamos retirada ou envio conforme a sua região. O prazo e o valor exatos são informados antes de você confirmar o pedido.",
  },
  {
    question: "Posso trocar se a peça não servir?",
    answer:
      "Pode conversar com a gente! Orientamos o prazo e as condições de troca no próprio atendimento para você comprar tranquila e sem surpresa.",
  },
];

export default function Home() {
  const featuredProducts = products.filter((product) => product.featured);
  const jewelryHighlights = [
    products.find((p) => p.slug === "cordao-camadas-salvia"),
    products.find((p) => p.slug === "brinco-forma-dourado"),
    products.find((p) => p.slug === "anel-pedra-rosa"),
  ].filter((item): item is (typeof products)[number] => Boolean(item));

  const siteUrl = getSiteUrl();
  const whatsappHeroUrl = buildDirectWhatsAppUrl(
    `Olá, ${SITE_CONFIG.name}! Vi a coleção no site e queria conhecer as peças disponíveis.`,
  );
  const whatsappLocationUrl = buildDirectWhatsAppUrl(
    `Olá, ${SITE_CONFIG.name}! Vim pelo site e gostaria de combinar uma visita ou entrega em ${SITE_CONFIG.city}.`,
  );

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "ClothingStore",
      name: SITE_CONFIG.name,
      url: siteUrl,
      description: SITE_CONFIG.description,
      image: `${siteUrl}/images/hero-vpp-store.webp`,
      telephone: `+${SITE_CONFIG.whatsappNumber}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE_CONFIG.city,
        addressRegion: SITE_CONFIG.state,
        addressCountry: "BR",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqItems.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <HomeMotion>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. Hero Editorial (Direção A — POSSE-inspired): leve, serifado e com foto visível na 1ª dobra mobile */}
      <section className="overflow-hidden">
        <div className="shell grid items-center gap-6 pb-8 pt-5 md:grid-cols-[0.88fr_1.12fr] md:gap-10 md:py-10 lg:gap-16 lg:py-14">
          <div className="relative z-10">
            <p data-hero-copy className="eyebrow">
              {SITE_CONFIG.city} · Nova coleção
            </p>
            <h1
              data-hero-copy
              className="mt-3 max-w-[11ch] font-display text-[clamp(2.85rem,6.8vw,5.8rem)] font-medium leading-[0.92] tracking-[-0.032em] text-ink md:mt-4"
            >
              Vista leve.{" "}
              <span className="block font-normal italic text-primary">
                Viva inteira.
              </span>
            </h1>
            <p
              data-hero-copy
              className="mt-4 max-w-md text-[0.97rem] leading-6 text-body md:mt-5 md:text-lg md:leading-8"
            >
              Vestidos fluidos, alfaiataria confortável e semijoias delicadas
              para acompanhar seus dias de sol, passeios e ocasiões especiais.
            </p>
            <div
              data-hero-copy
              className="mt-5 flex flex-wrap items-center gap-3 md:mt-7"
            >
              <Link href="/catalogo" className="btn-primary inline-flex gap-2">
                Conhecer a coleção
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <a
                href={whatsappHeroUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-1.5 px-2 text-sm font-semibold text-primary underline decoration-primary/35 underline-offset-4 transition hover:decoration-primary"
              >
                Tirar dúvida no WhatsApp
              </a>
            </div>
          </div>

          <div className="relative mt-1 md:mt-0">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-6 h-36 w-36 rounded-full bg-accent-soft/80 md:-left-8 md:right-auto md:h-52 md:w-52"
            />
            <div
              data-hero-media
              className="relative overflow-hidden rounded-[1.5rem] bg-surface-muted md:rounded-[1.75rem]"
            >
              <Image
                src="/images/hero-vpp-store.webp"
                alt="Mulher usando vestido verde sálvia fluido em ambiente de luz natural"
                width={1080}
                height={1620}
                priority
                sizes="(max-width: 767px) 92vw, (max-width: 1023px) 54vw, 52vw"
                className="aspect-[4/3.65] w-full object-cover object-[center_20%] md:aspect-[4/4.6] lg:aspect-[5/5.4]"
              />
            </div>

            <div
              data-hero-card
              className="relative z-10 ml-1 mr-14 -mt-8 flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-surface/96 p-3 shadow-[0_14px_38px_rgba(33,30,27,.12)] backdrop-blur sm:mx-0 sm:p-4 md:absolute md:bottom-5 md:left-5 md:mt-0 md:w-72"
            >
              <div>
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.14em] text-primary">
                  Destaque da semana
                </p>
                <p className="mt-0.5 font-display text-xl font-semibold leading-tight text-ink">
                  Vestido Enlace Sálvia
                </p>
              </div>
              <Link
                href="/produto/vestido-enlace-salvia"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-white transition hover:bg-primary-hover"
                aria-label="Ver Vestido Enlace Sálvia"
              >
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Categorias / Cápsulas */}
      <section className="section-space bg-surface" aria-labelledby="categorias-title">
        <div className="shell">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Explore por estilo</p>
              <h2 id="categorias-title" className="section-title mt-2.5">
                Encontre o seu{" "}
                <span className="italic text-primary">ritmo</span>
              </h2>
            </div>
            <Link
              href="/catalogo"
              className="hidden min-h-11 items-center gap-1.5 text-sm font-bold text-primary underline-offset-4 hover:underline sm:inline-flex"
            >
              Ver catálogo completo
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-4 md:gap-5">
            {categoryCards.map((category) => (
              <Link
                key={category.title}
                href={category.href}
                className="group overflow-hidden rounded-xl bg-surface-muted transition hover:-translate-y-0.5"
              >
                <div className="overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.alt}
                    width={384}
                    height={512}
                    sizes="(max-width: 767px) 46vw, 24vw"
                    className="aspect-[4/5] w-full object-cover object-[center_18%] transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-3.5 md:p-4">
                  <h3 className="font-display text-2xl font-semibold leading-tight text-ink">
                    {category.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-muted">{category.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-6 text-center sm:hidden">
            <Link
              href="/catalogo"
              className="btn-secondary inline-flex w-full gap-2"
            >
              Ver catálogo completo
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3. Favoritos da coleção (2 colunas mobile · 3 tablet · 4 desktop) */}
      <section className="section-space" aria-labelledby="destaques-title">
        <div className="shell">
          <div className="mx-auto max-w-xl text-center">
            <p className="eyebrow">Seleção da estação</p>
            <h2 id="destaques-title" className="section-title mt-2.5">
              Favoritos da coleção
            </h2>
            <p className="mt-3.5 text-[0.95rem] leading-7 text-body md:text-base">
              Modelagens leves, tecidos com bom caimento e cores pensadas para
              combinar entre si sem esforço.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-9 text-center">
            <Link href="/catalogo" className="btn-secondary inline-flex gap-2">
              Explorar todas as 24 peças
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Momento editorial (GSAP ScrollTrigger): Semijoias & Detalhes */}
      <section
        id="semijoias"
        data-editorial-jewelry-section
        className="scroll-mt-24 section-space bg-surface-muted/75"
        aria-labelledby="semijoias-title"
      >
        <div className="shell grid items-center gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          <div data-editorial-jewelry>
            <p className="eyebrow">O toque final</p>
            <h2 id="semijoias-title" className="section-title mt-2.5">
              Semijoias que{" "}
              <span className="italic text-primary">iluminam</span> o look
            </h2>
            <p className="mt-5 max-w-md text-[0.97rem] leading-7 text-body md:text-base md:leading-8">
              Brincos orgânicos, cordões em camadas e anéis delicados pensados
              para acompanhar vestidos leves — puro charme do dia até a noite.
            </p>
            <Link
              href="/catalogo?categoria=Acessórios"
              className="btn-primary mt-7 inline-flex gap-2"
            >
              Ver semijoias e acessórios
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>

          <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 md:gap-5">
            {jewelryHighlights.map((piece, index) => (
              <Link
                key={piece.id}
                href={`/produto/${piece.slug}`}
                data-editorial-jewelry
                className={`group block w-[68%] shrink-0 snap-start overflow-hidden rounded-2xl border border-border/80 bg-surface p-2.5 transition hover:-translate-y-1 sm:w-auto sm:shrink ${
                  index === 1 ? "md:translate-y-6" : ""
                }`}
              >
                <div className="overflow-hidden rounded-xl bg-surface-muted">
                  <Image
                    src={piece.image}
                    alt={piece.imageAlt}
                    width={360}
                    height={480}
                    sizes="(max-width: 639px) 68vw, (max-width: 767px) 30vw, 20vw"
                    className="aspect-[3/4] w-full object-cover transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                  />
                </div>
                <p className="mt-2.5 font-display text-xl font-semibold leading-tight text-ink sm:truncate sm:text-xl">
                  {piece.name}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-primary">
                  Ver detalhes
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Nossa História (Direção A — Our Story editorial) */}
      <section
        data-story-section
        className="section-space bg-surface"
        aria-labelledby="historia-title"
      >
        <div className="shell grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div className="overflow-hidden rounded-[1.5rem] bg-surface-muted md:rounded-[1.75rem]">
            <Image
              data-story-parallax
              src="/images/editorial-vpp-store.webp"
              alt="Duas mulheres caminhando juntas com roupas leves em luz natural"
              width={1280}
              height={758}
              sizes="(max-width: 1023px) 94vw, 58vw"
              className="aspect-[16/10] w-full scale-[1.06] object-cover object-center"
            />
          </div>

          <div>
            <p className="eyebrow">Nossa história</p>
            <h2 id="historia-title" className="section-title mt-3 max-w-[10ch]">
              Estilo que cabe na{" "}
              <span className="italic text-primary">vida real</span>
            </h2>
            <p className="mt-5 text-[0.97rem] leading-7 text-body md:text-base md:leading-8">
              Acreditamos em peças que fazem você se sentir bem sem complicação:
              acolhem o corpo, acompanham o movimento e deixam espaço para a sua
              personalidade.
            </p>
            <p className="mt-4 text-[0.97rem] leading-7 text-body md:text-base md:leading-8">
              Cada escolha da vitrine combina leveza, cores alegres e aquele
              toque especial que transforma um dia comum em um momento memorável.
            </p>
            <Link
              href="/catalogo"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4 transition hover:text-primary-hover"
            >
              Descobrir as peças
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Faixa de confiança */}
      <section id="beneficios" className="bg-primary py-9 text-white">
        <div className="shell grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7">
          {benefits.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-3.5">
              <Icon size={25} weight="light" className="shrink-0 text-accent-soft" aria-hidden="true" />
              <div>
                <h2 className="text-sm font-bold">{title}</h2>
                <p className="mt-1 text-xs leading-5 text-white/75">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Como comprar (jornada calma em 3 passos) */}
      <section id="como-comprar" className="scroll-mt-24 section-space" aria-labelledby="comprar-title">
        <div className="shell grid items-center gap-8 rounded-[1.75rem] bg-accent-soft px-6 py-10 md:grid-cols-[0.78fr_1.22fr] md:px-10 md:py-12 lg:px-14">
          <div>
            <Sparkle size={28} weight="light" className="text-primary" aria-hidden="true" />
            <p className="eyebrow mt-4">Compra simples</p>
            <h2 id="comprar-title" className="section-title mt-2.5">
              Do clique para a conversa
            </h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              ["01", "Escolha", "Explore o catálogo e salve suas peças favoritas."],
              ["02", "Monte", "Selecione o tamanho e coloque no carrinho."],
              ["03", "Converse", "Envie o resumo pelo WhatsApp e combine entrega e pagamento."],
            ].map(([number, title, text]) => (
              <div key={number} className="border-l border-primary/25 pl-4">
                <span className="text-xs font-bold tracking-[0.1em] text-primary">
                  {number}
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-6 text-body">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ anti-objeção (inspirado em Rysa) */}
      <section
        id="duvidas"
        className="scroll-mt-24 bg-surface section-space"
        aria-labelledby="duvidas-title"
      >
        <div className="shell grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p className="eyebrow">Dúvidas frequentes</p>
            <h2 id="duvidas-title" className="section-title mt-2.5">
              Antes de chamar no WhatsApp
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-body md:text-base">
              Respostas diretas para você escolher com tranquilidade. Ainda ficou
              com alguma dúvida?
            </p>
            <a
              href={whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-primary underline underline-offset-4 hover:text-primary-hover"
            >
              Perguntar direto no WhatsApp
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>

          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* 9. Localização & Contato */}
      <section
        id="localizacao"
        className="scroll-mt-24 section-space"
        aria-labelledby="localizacao-title"
      >
        <div className="shell grid overflow-hidden rounded-[1.75rem] border border-border bg-surface lg:grid-cols-[0.78fr_1.22fr]">
          <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-12">
            <p className="eyebrow">Contato e localização</p>
            <h2 id="localizacao-title" className="section-title mt-2.5">
              Estamos em{" "}
              <span className="italic text-primary">{SITE_CONFIG.city}</span>
            </h2>
            <p className="mt-4 text-sm leading-7 text-body md:text-base">
              Atendemos em {SITE_CONFIG.addressLabel}, combinando retirada ou
              envio direto com você pelo WhatsApp.
            </p>
            <p className="mt-2 text-xs font-medium text-muted">
              {SITE_CONFIG.openingHours}
            </p>

            <div className="mt-6 space-y-3">
              <a
                href={SITE_CONFIG.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center gap-3 rounded-xl border border-border bg-canvas px-4 text-sm font-semibold text-ink transition hover:border-primary"
              >
                <MapPin size={22} className="shrink-0 text-primary" aria-hidden="true" />
                <span className="flex-1">{SITE_CONFIG.addressLabel}</span>
                <ArrowSquareOut size={18} className="shrink-0 text-muted" aria-hidden="true" />
              </a>

              <a
                href={whatsappLocationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center gap-3 rounded-xl border border-border bg-canvas px-4 text-sm font-semibold text-ink transition hover:border-success"
              >
                <WhatsappLogo
                  size={22}
                  weight="fill"
                  className="shrink-0 text-success"
                  aria-hidden="true"
                />
                <span className="flex-1">WhatsApp: {SITE_CONFIG.whatsappDisplay}</span>
                <ArrowSquareOut size={18} className="shrink-0 text-muted" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="min-h-[19rem] border-t border-border bg-surface-muted sm:min-h-[24rem] lg:min-h-[32rem] lg:border-l lg:border-t-0">
            <iframe
              src={SITE_CONFIG.mapsEmbedUrl}
              title={`Mapa de ${SITE_CONFIG.addressLabel}`}
              className="h-full min-h-[19rem] w-full sm:min-h-[24rem] lg:min-h-[32rem]"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      {/* 10. Newsletter */}
      <section className="bg-surface py-14 md:py-20" aria-labelledby="newsletter-title">
        <div className="shell flex flex-col items-center text-center">
          <p className="eyebrow">Novidades sem excesso</p>
          <h2 id="newsletter-title" className="section-title mt-2.5 max-w-[18ch]">
            Um pouco de charme na sua caixa de entrada
          </h2>
          <p className="mb-7 mt-4 max-w-lg text-sm leading-7 text-body md:text-base">
            Receba em primeira mão as novas peças, combinações de looks e
            cuidados com suas semijoias.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </HomeMotion>
  );
}
