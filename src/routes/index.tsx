import { createFileRoute } from "@tanstack/react-router";
import { Clock, Instagram, MapPin, Navigation, Phone, Star, Utensils, Wallet } from "lucide-react";
import { useEffect, useState } from "react";

import buffet from "@/assets/buffet-valdos.jpg.asset.json";
import salao from "@/assets/salao-valdos.jpg.asset.json";
import logo from "@/assets/valdos-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { HORARIO_TEXTO, isOpenAt } from "@/lib/horario";

const TITLE = "Valdo's Bar e Restaurante — Comida caseira na Asa Sul, Brasília";
const DESCRIPTION =
  "Self-service de comida caseira na CRS 512, Asa Sul. Almoço de segunda a sábado, das 11h15 às 14h30. Veja como chegar.";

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

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 py-5">
          <a href="#topo" className="min-w-0">
            <img src={logo.url} alt="Valdo's Restaurante" width={1081} height={387} className="h-10 w-auto" />
          </a>
          <nav className="flex items-center gap-6 text-sm font-medium text-primary-foreground">
            <a href="#comida" className="hidden hover:underline sm:inline">
              A comida
            </a>
            <a href="#avaliacoes" className="hidden hover:underline sm:inline">
              Avaliações
            </a>
            <a
              href={INSTAGRAM_HREF}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abrir Instagram do Valdo's em nova aba"
              className="inline-flex items-center gap-1.5 rounded-md border border-primary-foreground/50 px-2.5 py-2 text-xs transition-colors hover:bg-primary-foreground/10 sm:text-sm"
            >
              <Instagram className="size-4" />
              Instagram
            </a>
            <Button asChild size="sm">
              <a href="#visite">Como chegar</a>
            </Button>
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
          <div className="mx-auto w-full max-w-6xl px-5 pb-16 pt-32 text-primary-foreground">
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
              Self-service com tempero de casa na CRS 512, Asa Sul. De segunda a sábado, das 11h15 às
              14h30.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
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
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:grid-cols-3">
            {[
              { Icon: Clock, titulo: "Horário", texto: HORARIO_TEXTO },
              { Icon: MapPin, titulo: "Endereço", texto: "CRS 512, Loja 61 — Asa Sul, Brasília" },
              { Icon: Wallet, titulo: "Preço", texto: "R$ 20–40 por pessoa" },
            ].map(({ Icon, titulo, texto }) => (
              <div key={titulo} className="grid grid-cols-[auto_minmax(0,1fr)] gap-4">
                <Icon className="mt-1 size-6 shrink-0 text-primary" />
                <div className="min-w-0">
                  <h2 className="text-lg font-semibold">{titulo}</h2>
                  <p className="text-muted-foreground">{texto}</p>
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
              No Valdo's você monta o seu prato no self-service: a comida do dia a dia, bem temperada e
              leve no sal, saindo fresquinha na hora do almoço. Bom, barato e sem espera.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Self-service por quilo",
                "Ambiente reformado e climatizado",
                "Acessível para todos",
                "No local, para viagem ou entrega",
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
        </section>

        <section id="avaliacoes" className="bg-secondary text-secondary-foreground">
          <div className="mx-auto max-w-6xl px-5 py-20">
            <p className="text-sm font-semibold uppercase tracking-widest text-accent">Avaliações no Google</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Quem almoça, volta.</h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {AVALIACOES.map((a) => (
                <figure key={a.nome} className="rounded-2xl bg-background/10 p-6">
                  <blockquote className="text-lg leading-relaxed">“{a.texto}”</blockquote>
                  <figcaption className="mt-4 text-sm font-semibold text-secondary-foreground/80">
                    {a.nome}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="visite" className="mx-auto max-w-6xl px-5 py-20">
          <div className="rounded-3xl border border-border bg-card p-8 sm:p-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">Visite</p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">Venha almoçar com a gente.</h2>
            <dl className="mt-8 grid gap-8 sm:grid-cols-3">
              <div>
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
            <div className="mt-10 flex flex-wrap gap-3">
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
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90">
                <a href={INSTAGRAM_HREF} target="_blank" rel="noreferrer">
                  <Instagram /> Acompanhe o Valdo's no Instagram
                </a>
              </Button>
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
