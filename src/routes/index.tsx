import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight, Check, Clock, Scale, Gavel, Link2, Radio, FileText, GitBranch, Layers,
  FileDown, ArrowLeftRight, Database, Search, Timer, Briefcase, AlertTriangle, Volume2,
} from "lucide-react";
import { Reveal } from "@/components/lp/Reveal";
import { QuickScreen, DeepScreen } from "@/components/lp/Screens";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Sua Tese | Saiba em minutos como os tribunais decidem" },
      { name: "description", content: "Pesquisa de jurisprudência com inteligência artificial em mais de 18 milhões de decisões de 91 tribunais e órgãos." },
      { property: "og:title", content: "Sua Tese | Saiba em minutos como os tribunais decidem" },
      { property: "og:description", content: "Pesquisa de jurisprudência com inteligência artificial para advogados autônomos, equipes e escritórios." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const CTA = "Liberar minha consulta grátis";
const SIGNUP_URL = "https://suatese.ai/cadastro";

function CtaButton({ big = false }: { big?: boolean }) {
  return (
    <a
      href={SIGNUP_URL}
      className={`group pulse inline-flex items-center justify-center gap-2 rounded-lg bg-primary font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-hover ${big ? "px-7 py-4 text-base" : "px-5 py-3 text-sm"}`}
    >
      {CTA}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
    </a>
  );
}

function Eyebrow({ children, icon: Icon }: { children: ReactNode; icon?: typeof Search }) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
      {Icon && <Icon className="icon-anim size-4" />}
      {children}
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-ink/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <a aria-label="suatese.ai — início" className="shrink-0" href="/">
          <img src="/brand/suatese-logo-branco.svg" alt="suatese.ai" width={116} height={20} className="h-[15px] w-auto max-w-none min-[400px]:h-[17px] sm:h-5" draggable={false} />
        </a>
        <nav className="hidden items-center gap-7 text-sm text-ink-foreground md:flex">
          <a href="#problemas" className="transition-colors hover:text-primary-foreground">Problemas</a>
          <a href="#funcionalidades" className="transition-colors hover:text-primary-foreground">Consulta Rápida</a>
          <a href="#profunda" className="transition-colors hover:text-primary-foreground">Pesquisa Profunda</a>
        </nav>
        <a href={SIGNUP_URL} className="group inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover">
          <span className="hidden sm:inline">{CTA}</span><span className="sm:hidden">Consulta grátis</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </a>
      </div>
    </header>
  );
}

function Vsl() {
  const ref = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  // React não grava o atributo "muted" no HTML do servidor; sem ele o navegador bloqueia o autoplay.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    v.play().catch(() => {});
  }, []);
  const unmute = () => {
    const v = ref.current;
    if (!v) return;
    v.currentTime = 0;
    v.muted = false;
    v.controls = true;
    setMuted(false);
    void v.play();
  };
  return (
    <div className="relative mx-auto mt-10 w-full max-w-4xl overflow-hidden rounded-2xl border border-border bg-black shadow-(--shadow-card)">
      <video
        ref={ref}
        className="aspect-video w-full"
        src="/video/vsl.mp4"
        poster="/video/vsl-poster.jpg"
        autoPlay
        muted
        playsInline
        preload="auto"
      />
      {muted && (
        <button
          type="button"
          onClick={unmute}
          className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors hover:bg-black/35"
          aria-label="Ativar o som e assistir do início"
        >
          <span className="pulse inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground sm:text-base">
            <Volume2 className="size-5" />
            Clique para ativar o som
          </span>
        </button>
      )}
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]" />
      <div className="pointer-events-none absolute -top-40 left-1/2 size-[640px] -translate-x-1/2 rounded-full bg-rose/60 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-20 text-center sm:px-8 sm:pt-28">
        <Reveal>
          <p className="mx-auto max-w-2xl text-sm font-medium text-primary">
            Pesquisa de jurisprudência com inteligência artificial para advogados autônomos, equipes e escritórios.
          </p>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mx-auto mt-6 max-w-5xl text-4xl font-bold leading-[1.05] tracking-[-0.035em] text-foreground sm:text-6xl lg:text-7xl">
            Saiba em minutos como os tribunais decidem <span className="text-primary">sobre a sua tese.</span>
          </h1>
        </Reveal>
        <Reveal delay={180}>
          <Vsl />
        </Reveal>
        <Reveal delay={240}>
          <p className="mx-auto mt-7 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Você escreve a tese. A Sua Tese pesquisa em mais de 18 milhões de decisões de 91 tribunais e órgãos e devolve a viabilidade, o entendimento predominante, as divergências e os precedentes para conferir na origem.
          </p>
        </Reveal>
        <Reveal delay={360} className="mt-10 flex flex-col items-center gap-4">
          <CtaButton big />
          <p className="max-w-md text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Primeira Consulta Rápida grátis.</span> Sem cartão. Resultado em cerca de 1 a 2 minutos.
          </p>
        </Reveal>
        <Reveal delay={200} className="mt-12 grid grid-cols-3 gap-4 border-y border-border py-6 sm:mx-auto sm:max-w-3xl">
          {[
            { icon: Database, v: "+18 mi", l: "decisões" },
            { icon: Gavel, v: "91", l: "tribunais e órgãos" },
            { icon: Timer, v: "1 a 2 min", l: "Consulta Rápida" },
          ].map(({ icon: I, v, l }) => (
            <div key={l} className="flex flex-col items-center gap-1">
              <I className="icon-anim size-5 text-primary" />
              <div className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">{v}</div>
              <div className="text-xs text-muted-foreground">{l}</div>
            </div>
          ))}
        </Reveal>
        <div className="relative mt-16 grid gap-6 text-left lg:grid-cols-2 lg:gap-10">
          <Reveal delay={100} className="float"><QuickScreen /></Reveal>
          <Reveal delay={260} className="float lg:mt-14 [animation-delay:1.5s]"><DeepScreen /></Reveal>
        </div>
      </div>
    </section>
  );
}

function Problems() {
  const pains = [
    { icon: Search, t: "Abrir portais" },
    { icon: FileText, t: "Ler dezenas de decisões" },
    { icon: ArrowLeftRight, t: "Comparar turmas" },
    { icon: AlertTriangle, t: "Separar o que ajuda do que atrapalha" },
  ];
  return (
    <section id="problemas" className="scroll-mt-16 border-y border-border bg-secondary">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <div>
          <Reveal><Eyebrow icon={Clock}>Problemas que a Sua Tese resolve</Eyebrow></Reveal>
          <Reveal delay={100}>
            <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl">
              O cliente quer uma resposta hoje. A peça tem prazo. <span className="text-primary">A jurisprudência não cabe numa tarde.</span>
            </h2>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Responder se a tese tem chance e fundamentá-la exige abrir portais, ler dezenas de decisões, comparar turmas e separar o que ajuda do que atrapalha. Quem faz sozinho perde horas que não viram honorários. Quem delega ainda precisa conferir tudo o que voltou.
            </p>
          </Reveal>
        </div>
        <div className="flex flex-col justify-center">
          <ul className="border-t border-border">
            {pains.map(({ icon: I, t }, i) => (
              <Reveal as="li" key={t} delay={i * 90} className="group flex items-center gap-4 border-b border-border py-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-card text-primary shadow-(--shadow-card)">
                  <I className="icon-anim icon-hover size-5" />
                </span>
                <span className="font-medium text-foreground">{t}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={200} className="mt-8 rounded-2xl border border-border bg-card p-7 shadow-(--shadow-card)">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              <Briefcase className="icon-anim size-4 text-primary" /> A conta
            </div>
            <div className="mt-4 grid grid-cols-3 items-end gap-3 border-b border-border pb-5">
              <div><div className="text-2xl font-bold text-foreground">3 h</div><div className="text-xs text-muted-foreground">por pesquisa</div></div>
              <div><div className="text-2xl font-bold text-foreground">R$ 300</div><div className="text-xs text-muted-foreground">sua hora</div></div>
              <div><div className="text-2xl font-bold text-primary">R$ 9 mil</div><div className="text-xs text-muted-foreground">10 teses/mês</div></div>
            </div>
            <p className="mt-5 leading-relaxed text-muted-foreground">
              Se cada pesquisa leva 3 horas e a sua hora vale R$ 300, 10 teses por mês somam R$ 9 mil em horas que não viraram honorários. Com a Sua Tese, <span className="font-semibold text-foreground">a resposta ao cliente sai em 1 a 2 minutos</span> e <span className="font-semibold text-foreground">a pesquisa para fundamentar a peça em 4 a 5 minutos</span>. <span className="text-xs">(Exemplo ilustrativo.)</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Choice({ name, options, value, onChange }: { name: string; options: string[]; value: string; onChange: (v: string) => void }) {
  return (
    <div className="grid gap-2 sm:grid-cols-3">
      {options.map((o) => (
        <label key={o} className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-3 text-sm transition-all ${value === o ? "border-primary bg-accent font-semibold text-primary" : "border-input bg-card text-foreground hover:border-primary/50"}`}>
          <input type="radio" name={name} value={o} checked={value === o} onChange={() => onChange(o)} className="sr-only" required />
          <span className={`grid size-4 shrink-0 place-items-center rounded-full border ${value === o ? "border-primary bg-primary" : "border-input"}`}>
            {value === o && <Check className="size-3 text-primary-foreground" />}
          </span>
          {o}
        </label>
      ))}
    </div>
  );
}

function formatPhone(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function LeadForm() {
  const [nome, setNome] = useState("");
  const [whats, setWhats] = useState("");
  const [area, setArea] = useState("");
  const [quem, setQuem] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (nome.trim().length < 2) return setErro("Informe seu nome.");
    if (whats.replace(/\D/g, "").length < 10) return setErro("Informe o WhatsApp com DDD.");
    if (!area || !quem) return setErro("Responda as duas perguntas.");
    setErro("");
    setEnviando(true);
    window.location.href = SIGNUP_URL;
  };

  const input = "w-full rounded-lg border border-input bg-card px-4 py-3 text-foreground outline-hidden transition-shadow placeholder:text-muted-foreground focus:border-primary focus:ring-3 focus:ring-primary/15";

  return (
    <section id="formulario" className="relative scroll-mt-16 overflow-hidden">
      <div className="grid-lines pointer-events-none absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,transparent,black_30%,black_70%,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="grid items-center gap-12 rounded-3xl bg-accent p-6 sm:p-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            
            <Reveal delay={100}>
              <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl">Libere sua primeira consulta grátis</h2>
            </Reveal>
            <Reveal delay={200}><p className="mt-5 text-lg text-muted-foreground">Preencha e vá direto para a pesquisa. Sem cartão.</p></Reveal>
          </div>
          <Reveal delay={150}>
            <form onSubmit={submit} noValidate className="space-y-5 rounded-2xl border border-border bg-card p-6 shadow-(--shadow-card) sm:p-8">
              <div className="space-y-2">
                <label htmlFor="nome" className="text-sm font-semibold text-foreground">Seu nome</label>
                <input id="nome" className={input} value={nome} onChange={(e) => setNome(e.target.value)} autoComplete="name" maxLength={100} />
              </div>
              <div className="space-y-2">
                <label htmlFor="whats" className="text-sm font-semibold text-foreground">Seu WhatsApp</label>
                <input id="whats" type="tel" inputMode="tel" placeholder="Telefone com DDD" className={input} value={whats} onChange={(e) => setWhats(formatPhone(e.target.value))} autoComplete="tel" />
              </div>
              <fieldset className="space-y-2">
                <legend className="mb-2 text-sm font-semibold text-foreground">Qual é a sua principal área de atuação?</legend>
                <Choice name="area" options={["Trabalhista", "Cível", "Outra"]} value={area} onChange={setArea} />
              </fieldset>
              <fieldset className="space-y-2">
                <legend className="mb-2 text-sm font-semibold text-foreground">Quem pesquisa jurisprudência hoje?</legend>
                <Choice name="quem" options={["Eu mesmo, sem estagiário", "Tenho estagiário ou júnior", "Divido com o escritório"]} value={quem} onChange={setQuem} />
              </fieldset>
              {erro && <p role="alert" className="text-sm font-medium text-destructive">{erro}</p>}
              <button type="submit" disabled={enviando} className="group inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-4 font-semibold text-primary-foreground transition-all hover:-translate-y-0.5 hover:bg-primary-hover disabled:opacity-70">
                {CTA}
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

type Feat = { icon: typeof Search; t: string; d: string };

function FeatureGrid({ items }: { items: Feat[] }) {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
      {items.map(({ icon: I, t, d }, i) => (
        <Reveal key={t} delay={(i % 3) * 100} className="group bg-card p-7 transition-colors hover:bg-accent">
          <span className="grid size-11 place-items-center rounded-xl bg-accent text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
            <I className="icon-anim icon-hover size-5" />
          </span>
          <h3 className="mt-5 text-lg font-semibold tracking-tight text-foreground">{t}</h3>
          <p className="mt-2 leading-relaxed text-muted-foreground">{d}</p>
        </Reveal>
      ))}
    </div>
  );
}

function ModeHead({ id, icon, name, time, use }: { id?: string; icon: typeof Search; name: string; time: string; use: string }) {
  const I = icon;
  return (
    <Reveal className="mb-8 flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
      <div id={id} className="flex scroll-mt-24 items-center gap-3">
        <span className="grid size-10 place-items-center rounded-lg bg-ink text-primary-foreground"><I className="icon-anim size-5" /></span>
        <span className="text-xl font-bold tracking-tight text-foreground">{name}</span>
      </div>
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-medium text-primary"><Clock className="size-3.5" />{time}</span>
        <span className="text-muted-foreground">{use}</span>
      </div>
    </Reveal>
  );
}

function Features() {
  return (
    <section id="funcionalidades" className="scroll-mt-16 border-t border-border bg-secondary">
      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal className="flex justify-center"><Eyebrow icon={Layers}>Principais funcionalidades</Eyebrow></Reveal>
          <Reveal delay={100}><h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl">Duas pesquisas, para dois momentos do seu caso</h2></Reveal>
          <Reveal delay={200}><p className="mt-5 text-lg text-muted-foreground">A Consulta Rápida responde se existe caminho. A Pesquisa Profunda mostra como fundamentar.</p></Reveal>
        </div>
        <div className="mt-16">
          <ModeHead icon={Search} name="Consulta Rápida" time="cerca de 1 a 2 minutos" use="para orientar o cliente e triar o caso" />
          <FeatureGrid items={[
            { icon: Scale, t: "Viabilidade da tese", d: "Positiva, negativa ou neutra, com a explicação e a contagem dos julgados que sustentam a leitura." },
            { icon: Gavel, t: "O que os tribunais decidem", d: "Receba o entendimento predominante, as divergências e os alertas, inclusive quando o cenário é contrário." },
            { icon: Link2, t: "Julgados para conferir", d: "Cada julgado traz tribunal, número e data, com link direto quando o tribunal oferece." },
          ]} />
        </div>
        <div className="mt-20">
          <ModeHead id="profunda" icon={Layers} name="Pesquisa Profunda" time="cerca de 4 a 5 minutos" use="para fundamentar a inicial, a defesa ou o recurso" />
          <FeatureGrid items={[
            { icon: Radio, t: "Consulta ao vivo nos tribunais", d: "Soma ao acervo a busca ao vivo nos portais de tribunais que têm busca pública." },
            { icon: FileText, t: "Acórdãos-chave em ficha", d: "Ementa, data e, quando o tribunal informa, relator, órgão julgador e link de cada acórdão-chave, conferido na base de origem." },
            { icon: GitBranch, t: "Mapa de divergência", d: "Veja como os órgãos julgadores decidem e onde há dissenso." },
            { icon: Layers, t: "Plano de sustentação", d: "Receba um plano de sustentação em camadas e a recomendação estratégica." },
            { icon: FileDown, t: "Word no formato de peça", d: "Leve tudo em Word, organizado para você ir direto para a redação." },
            { icon: ArrowLeftRight, t: "Pesquise dos dois lados", d: "Escolha sustentar a tese, atacá-la ou ler o cenário de forma neutra, e veja o que a outra parte pode usar contra você." },
          ]} />
          <Reveal className="mt-6 flex flex-col items-start gap-5 rounded-2xl bg-ink p-8 text-primary-foreground sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary"><Database className="icon-anim size-6" /></span>
              <div>
                <div className="text-lg font-semibold">Acervo que cresce toda noite</div>
                <div className="text-ink-foreground">Mais de 18 milhões de decisões de 91 tribunais e órgãos.</div>
              </div>
            </div>
          </Reveal>
          <Reveal className="mt-8 text-center text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">Nota:</span> A Sua Tese entrega a pesquisa. A estratégia e a peça continuam sendo suas.
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8">
      <Reveal className="relative overflow-hidden rounded-3xl bg-accent px-6 py-14 sm:px-14">
        <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-rose blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow icon={Gavel}>Comece por uma tese sua</Eyebrow>
            <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-foreground sm:text-5xl">Antes de responder ao cliente, veja como os tribunais decidem.</h2>
            <p className="mt-5 text-lg text-muted-foreground">Faça a primeira Consulta Rápida com uma tese real e use a Pesquisa Profunda quando precisar da fundamentação completa para a peça.</p>
          </div>
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <CtaButton big />
            <p className="text-sm text-muted-foreground">Primeira Consulta Rápida grátis. Sem cartão.</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-secondary">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <img src="/brand/suatese-logo.svg" alt="suatese.ai" width={116} height={20} className="h-5 w-auto" />
        <p className="text-sm text-muted-foreground">Pesquisou. Fundamentou. <span className="font-semibold text-foreground">Sua Tese, sustentada.</span></p>
      </div>
      <div className="mx-auto max-w-7xl border-t border-border px-5 py-6 text-xs text-muted-foreground sm:px-8">
        A pesquisa apoia o trabalho jurídico. A avaliação do caso e a peça são do advogado.
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground antialiased">
      <Header />
      <main>
        <Hero />
        <Problems />
        <LeadForm />
        <Features />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
