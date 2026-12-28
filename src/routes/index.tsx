import { createFileRoute } from "@tanstack/react-router";
import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Instagram,
  MapPin,
  Navigation,
  Pause,
  Phone,
  Play,
  Star,
  Utensils,
  Wallet,
} from "lucide-react";
import { useEffect, useState } from "react";

import buffet from "@/assets/buffet-valdos.jpg.asset.json";
import salao from "@/assets/salao-valdos.jpg.asset.json";
import { Button } from "@/components/ui/button";
import { HORARIO_TEXTO, isOpenAt } from "@/lib/horario";
import { CARDAPIO_SEMANAL, diaEspecialAt } from "@/lib/cardapio";

const TITLE = "Valdo's Bar e Restaurante — Comida caseira na Asa Sul, Brasília";
const DESCRIPTION =
  "Self-service e marmitex de comida caseira na CRS 512, Asa Sul. Almoço de segunda a sábado, das 11h15 às 14h30. Veja como chegar.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "restaurant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const ENDERECO = "Asa Sul CRS 512, Loja 61 — Asa Sul, Brasília - DF, 70361-525";
const TELEFONE = "(61) 99943-0796";
const TEL_HREF = "tel:+5561999430796";
const INSTAGRAM_HREF = "https://www.instagram.com/valdosrestaurante/";
const IFOOD_HREF =
  "https://www.ifood.com.br/delivery/brasilia-df/valdos-restaurante-asa-sul/2721eafa-5946-4743-966a-ccc7f5f0efb8";
const ROTA_HREF =
  "https://www.google.com/maps/dir/?api=1&destination=" +
  encodeURIComponent("Valdo's Bar e Restaurante, CRS 512 Loja 61, Asa Sul, Brasília - DF");

const AVALIACOES = [
  {
    nome: "Marcelo Pascale",
    texto:
      "O interior surpreende, revelando um ambiente bem projetado, de excelente estética, limpo e agradável. Tempero caseiro e preço bastante atrativo. Atendimento cortês e eficiente.",
  },
  {
    nome: "Brenda Viana",
    texto:
      "Tive uma grata surpresa ao conhecer o Valdo's. Achei o ambiente agradável, bem organizado, bonito. Atendimento bom, comida com um bom tempero, leve no sal.",
  },
  {
    nome: "Yara Pereira",
    texto:
      "Ficou maravilhoso: o toque rústico, o ar-condicionado, o espaço para circulação, até a acessibilidade foi vista. A comida é muito bem temperada.",
  },
  {
    nome: "Izabella Iglesias",
    texto: "Lugar bem aconchegante com comida muito boa e bem temperada e preço bem justo! O básico que atende muito. Recomendo demais",
  },
  {
    nome: "Mateus Gonçalves",
    texto: "Uma excelente opção na Asa Sul, restaurante com comida honesta e preço bom. Atendimento é muito bom e espaço é bem agradável.",
  },
  {
    nome: "Leniomar Oliveira Morais",
    texto: "Comida simples e gostosa, tempero na medida, boas opções, dá pra montar um bom prato.",
  },
  {
    nome: "Hadassa Lopes",
    texto: "Comida muito gostosa atendimento maravilhoso.",
  },
  {
    nome: "Nillo Trindade",
    texto: "A comida sempre ótima, muito caprichosos e atendimento excelente. Recomendo!",
  },
  {
    nome: "CB SEM RODEIOS",
    texto: "Em conta. E você come bem",
  },
  {
    nome: "Joaquim Lopes Barbosa Filho",
    texto: "Achei incrível, ambiente agradavel. Comida de primeira com preço em conta!!!!!",
  },
  {
    nome: "Marília Marques",
    texto: "Ótima comida e atendimento",
  },
  {
    nome: "livros daiber",
    texto: "Muito bom e preços justos.",
  },
];

function StatusAberto() {
  const [aberto, setAberto] = useState<boolean | null>(null);
  useEffect(() => {
    const update = () => setAberto(isOpenAt(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);
  if (aberto === null) return null;
  return (
    <span
      data-testid="status-aberto"
      className="inline-flex items-center gap-2 rounded-full bg-background/90 px-3 py-1 text-sm font-medium text-foreground"
    >
      <span className={`size-2 rounded-full ${aberto ? "bg-accent" : "bg-primary"}`} />
      {aberto ? "Aberto agora · fecha às 14h30" : "Fechado agora · abre às 11h15"}
    </span>
  );
}

function AvaliacoesCarousel() {
  const [carouselRef, api] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    duration: 25,
  });
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [focused, setFocused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!api) return;
    const updateIndex = () => setIndex(api.selectedScrollSnap());
    const startDrag = () => setDragging(true);
    const endDrag = () => setDragging(false);
    updateIndex();
    api.on("select", updateIndex);
    api.on("reInit", updateIndex);
    api.on("pointerDown", startDrag);
    api.on("pointerUp", endDrag);
    return () => {
      api.off("select", updateIndex);
      api.off("reInit", updateIndex);
      api.off("pointerDown", startDrag);
      api.off("pointerUp", endDrag);
    };
  }, [api]);

  useEffect(() => {
    if (!api || paused || dragging || focused || reduceMotion) return;
    const timer = window.setTimeout(() => api.scrollNext(), 3200);
    return () => window.clearTimeout(timer);
  }, [api, index, paused, dragging, focused, reduceMotion]);

  return (
    <div
      className="mt-10"
      role="region"
      aria-label="Carrossel de avaliações selecionadas"
      aria-roledescription="carrossel"
      onFocusCapture={(event) => {
        if (event.target.matches(":focus-visible")) setFocused(true);
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          api?.scrollPrev(reduceMotion);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          api?.scrollNext(reduceMotion);
        }
      }}
    >
      <div ref={carouselRef} className="overflow-hidden">
        <div className="-ml-6 flex touch-pan-y" aria-live={paused || reduceMotion ? "polite" : "off"}>
          {AVALIACOES.map((a, i) => (
            <div
              key={a.nome}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${AVALIACOES.length}`}
              className="flex min-w-0 shrink-0 grow-0 basis-full pl-6 md:basis-1/3"
            >
              <figure className="flex min-h-52 flex-1 flex-col justify-between rounded-2xl bg-background/10 p-6">
                <blockquote className="text-lg leading-relaxed">“{a.texto}”</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-secondary-foreground/80">
                  {a.nome}
                </figcaption>
              </figure>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1" aria-label="Escolher avaliação">
          {AVALIACOES.map((a, i) => (
            <button
              key={a.nome}
              type="button"
              aria-label={`Ver avaliação de ${a.nome}`}
              aria-current={index === i ? "true" : undefined}
              onClick={() => api?.scrollTo(i, reduceMotion)}
              className="grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-accent"
            >
              <span className={`size-2 rounded-full transition-colors ${index === i ? "bg-accent" : "bg-secondary-foreground/40"}`} />
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Avaliação anterior"
            onClick={() => api?.scrollPrev(reduceMotion)}
            className="grid size-10 place-items-center rounded-full border border-secondary-foreground/30 hover:bg-background/10 focus-visible:outline-2 focus-visible:outline-accent"
          >
            <ChevronLeft className="size-5" />
          </button>
          {!reduceMotion && (
            <button
              type="button"
              aria-label={paused ? "Retomar carrossel" : "Pausar carrossel"}
              onClick={() => setPaused((current) => !current)}
              className="grid size-10 place-items-center rounded-full border border-secondary-foreground/30 hover:bg-background/10 focus-visible:outline-2 focus-visible:outline-accent"
            >
              {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
            </button>
          )}
          <button
            type="button"
            aria-label="Próxima avaliação"
            onClick={() => api?.scrollNext(reduceMotion)}
            className="grid size-10 place-items-center rounded-full bg-accent text-accent-foreground hover:bg-accent/90 focus-visible:outline-2 focus-visible:outline-accent"
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function CardapioSemanal() {
  const [diaAtual, setDiaAtual] = useState<string | undefined>(undefined);

  useEffect(() => {
    const update = () => setDiaAtual(diaEspecialAt(new Date())?.weekday);
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section id="cardapio" className="border-y border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">Cardápio semanal</p>
          <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Pratos especiais da semana.</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            De segunda a sexta, o nosso self-service tem um especial diferente para o seu almoço.
          </p>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {CARDAPIO_SEMANAL.map((item) => {
            const hoje = item.weekday === diaAtual;
            return (
              <article
                key={item.weekday}
                className={`flex min-h-40 flex-col rounded-2xl border p-5 ${hoje ? "border-primary bg-primary text-primary-foreground shadow-md" : "border-border bg-background"}`}
              >
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-sans text-base font-semibold">{item.dia}</h3>
                  {hoje && (
                    <span className="rounded-full bg-accent px-2.5 py-1 text-xs font-semibold text-accent-foreground">
                      Hoje
                    </span>
                  )}
                </div>
                <ul className="mt-4 grid gap-2">
                  {item.pratos.map((prato) => (
                    <li key={prato} className="text-lg font-medium leading-snug">
                      {prato}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-2 px-3 py-4 sm:gap-4 sm:px-5 sm:py-5">
          <a href="#topo" className="min-w-0">
            {/* Make the original dark pixels transparent without redrawing the official wordmark. */}
            <svg aria-hidden="true" className="absolute size-0" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <filter id="valdos-logo-cutout" colorInterpolationFilters="sRGB">
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0.98
                            0 0 0 0 0.97
                            0 0 0 0 0.94
                            0.26575 0.894 0.09025 0 -0.16"
                  />
                </filter>
                <filter id="ifood-logo-cutout" colorInterpolationFilters="sRGB">
                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 1
                            0 0 0 0 1
                            0 0 0 0 1
                            0 1.15 0 0 -0.10"
                  />
                </filter>
              </defs>
            </svg>
            <span className="relative block h-14 w-32 max-w-full overflow-hidden sm:h-24 sm:w-56">
              <img
                src="/valdos-logo-oficial.webp"
                alt="Valdo's Restaurante"
                width={150}
                height={150}
                className="absolute left-0 top-1/2 h-auto w-full -translate-y-1/2"
                style={{ filter: "url(#valdos-logo-cutout) drop-shadow(0 2px 3px oklch(0.12 0 0 / 0.8))" }}
                fetchPriority="high"
              />
            </span>
          </a>
          <nav className="flex items-center gap-2 text-sm font-medium text-primary-foreground sm:gap-6">
            <a href="#comida" className="hidden hover:underline sm:inline">
              A comida
            </a>
            <a href="#cardapio" className="whitespace-nowrap hover:underline">
              Cardápio
            </a>
            <a href="#avaliacoes" className="hidden hover:underline sm:inline">
              Avaliações
            </a>
          </nav>
        </div>
      </header>

      <main id="topo">
        <section className="relative isolate flex min-h-[88vh] items-end overflow-hidden">
          <img
            src={salao.url}
            alt="Salão do Valdo's com mesas de madeira, bancos estofados e luminárias amarelas"
            width={1792}
            height={1008}
            fetchPriority="high"
            className="absolute inset-0 -z-20 size-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-t from-foreground/90 via-foreground/55 to-foreground/40" />
          <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-36 text-primary-foreground sm:pt-48">
            <div className="flex flex-wrap items-center gap-3">
              <StatusAberto />
              <span className="inline-flex items-center gap-1.5 text-sm font-medium">
                <Star className="size-4 fill-accent text-accent" />
                4,4 no Google · 161 avaliações
              </span>
            </div>
            <h1 className="mt-5 max-w-3xl text-5xl font-semibold leading-[1.05] sm:text-7xl">
              Comida caseira, do jeito que o almoço pede.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-primary-foreground/90">
              Self-service e marmitex com tempero de casa.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                asChild
                size="lg"
                className="bg-[oklch(0.53_0.22_25)] text-[oklch(0.99_0_0)] hover:bg-[oklch(0.47_0.20_25)]"
              >
                <a href={IFOOD_HREF} target="_blank" rel="noopener noreferrer">
                  <span aria-hidden="true" className="relative block h-6 w-9 shrink-0 overflow-hidden">
                    <img
                      src="/ifood-logo.webp"
                      alt=""
                      width={512}
                      height={512}
                      className="absolute top-1/2 left-1/2 size-14 max-w-none -translate-x-1/2 -translate-y-1/2"
                      style={{ filter: "url(#ifood-logo-cutout)" }}
                    />
                  </span>
                  Pedir pelo iFood
                </a>
              </Button>
              <Button asChild size="lg">
                <a href={ROTA_HREF} target="_blank" rel="noreferrer">
                  <Navigation /> Como chegar
                </a>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-background/90 text-foreground">
                <a href={TEL_HREF}>
                  <Phone /> {TELEFONE}
                </a>
              </Button>
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={INSTAGRAM_HREF} target="_blank" rel="noreferrer">
                  <Instagram /> Siga no Instagram
                </a>
              </Button>
            </div>
          </div>
        </section>

        <section className="border-b border-border bg-card">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-11 md:grid-cols-3 md:py-14">
            {[
              { Icon: Clock, titulo: "Horário", texto: HORARIO_TEXTO },
              { Icon: MapPin, titulo: "Endereço", texto: "CRS 512, Loja 61 — Asa Sul, Brasília" },
              { Icon: Wallet, titulo: "Preço do quilo", texto: "R$ 66,90/kg" },
            ].map(({ Icon, titulo, texto }) => (
              <div key={titulo} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
                <Icon className="mt-1 size-7 shrink-0 text-primary" />
                <div className="min-w-0">
                  <h2 className="text-xl font-semibold">{titulo}</h2>
                  <p className="mt-2 text-[1.0625rem] leading-relaxed text-foreground">{texto}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="comida" className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">A comida</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Arroz, feijão e tempero de verdade.</h2>
            <p className="mt-5 text-lg text-muted-foreground">
              No Valdo's você monta o seu prato no self-service ou escolhe um marmitex para levar. Comida
              do dia a dia, bem temperada e leve no sal, saindo fresquinha na hora do almoço. Bom,
              barato e sem espera.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Self-service por quilo",
                "Ambiente reformado e climatizado",
                "Acessível para todos",
                "Marmitex para viagem ou entrega",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 font-medium">
                  <Utensils className="size-5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <img
            src={buffet.url}
            alt="Buffet self-service do Valdo's com pratos quentes, saladas e frutas"
            width={1792}
            height={1008}
            loading="lazy"
            className="aspect-4/3 w-full rounded-2xl object-cover"
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-2" role="group" aria-label="Fotos dos pratos do Valdo's">
            <img
              src="/prato-valdos-1.webp"
              alt="Prato do Valdo's com arroz, saladas e gratinado"
              width={803}
              height={822}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full rounded-2xl object-contain"
            />
            <img
              src="/prato-valdos-2.webp"
              alt="Prato do Valdo's com arroz, feijão, carne e salada"
              width={870}
              height={854}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full rounded-2xl object-contain"
            />
            <img
              src="/prato-valdos-3.webp"
              alt="Feijoada do Valdo's com arroz, couve, farofa e laranja"
              width={864}
              height={861}
              loading="lazy"
              decoding="async"
              className="aspect-square w-full rounded-2xl object-contain"
            />
          </div>
          <div className="flex flex-col gap-6 rounded-2xl border border-border bg-background p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:col-span-2">
            <div className="max-w-xl">
              <h3 className="text-2xl font-semibold sm:text-3xl">Confira nosso cardápio no iFood.</h3>
              <p className="mt-2 text-muted-foreground">
                Confira as opções e os preços de marmitex disponíveis para delivery e peça sua comida caseira sem sair de casa.
              </p>
            </div>
            <Button
              asChild
              size="lg"
              className="w-full shrink-0 bg-[oklch(0.53_0.22_25)] text-[oklch(0.99_0_0)] hover:bg-[oklch(0.47_0.20_25)] sm:w-auto"
            >
              <a href={IFOOD_HREF} target="_blank" rel="noopener noreferrer">
                <span aria-hidden="true" className="relative block h-6 w-9 shrink-0 overflow-hidden">
                  <img
                    src="/ifood-logo.webp"
                    alt=""
                    width={512}
                    height={512}
                    className="absolute top-1/2 left-1/2 size-14 max-w-none -translate-x-1/2 -translate-y-1/2"
                    style={{ filter: "url(#ifood-logo-cutout)" }}
                    loading="lazy"
                  />
                </span>
                Ver cardápio no iFood
              </a>
            </Button>
          </div>
        </section>

        <CardapioSemanal />

        <section id="avaliacoes" className="bg-secondary text-secondary-foreground">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Avaliações no Google</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Quem almoça, volta.</h2>
            <AvaliacoesCarousel />
          </div>
        </section>

        <section id="visite" className="mx-auto max-w-6xl px-5 py-20">
          <div className="grid gap-8 rounded-3xl border border-border bg-card p-6 sm:p-12 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-x-12">
            <div className="lg:self-end">
              <h2 className="text-4xl font-semibold sm:text-5xl">Venha conhecer!</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Conheça o nosso espaço e venha almoçar com a gente.
              </p>
            </div>
            <div className="mx-auto w-full max-w-[340px] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-center">
              <video
                className="aspect-[9/16] w-full rounded-2xl bg-foreground object-contain"
                controls
                playsInline
                preload="none"
                poster="/venha-conhecer.webp"
                aria-label="Vídeo de apresentação do Valdo's Restaurante"
                width={540}
                height={960}
              >
                <source src="/venha-conhecer.mp4" type="video/mp4" />
                Seu navegador não suporta a reprodução deste vídeo.
              </video>
            </div>
            <div className="lg:col-start-1 lg:self-start">
              <dl className="grid gap-6 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <dt className="font-semibold">Endereço</dt>
                  <dd className="mt-1 text-muted-foreground">{ENDERECO}</dd>
                </div>
                <div>
                  <dt className="font-semibold">Horário</dt>
                  <dd className="mt-1 text-muted-foreground">{HORARIO_TEXTO}. Fechado aos domingos.</dd>
                </div>
                <div>
                  <dt className="font-semibold">Telefone</dt>
                  <dd className="mt-1">
                    <a href={TEL_HREF} className="text-primary underline-offset-4 hover:underline">
                      {TELEFONE}
                    </a>
                  </dd>
                </div>
              </dl>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href={ROTA_HREF} target="_blank" rel="noreferrer">
                    <Navigation /> Abrir rota no Google Maps
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={TEL_HREF}>
                    <Phone /> Ligar
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-5 py-8 text-sm text-muted-foreground">
          Valdo's Bar e Restaurante · CRS 512, Loja 61 — Asa Sul, Brasília - DF
        </div>
      </footer>
    </div>
  );
}
