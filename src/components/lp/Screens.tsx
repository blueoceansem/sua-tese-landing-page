import { useEffect, useState, type ReactNode } from "react";
import { AlertTriangle, CheckCircle2, FileText, GitBranch, Layers, Link2, Loader2, Scale, Search, ShieldCheck } from "lucide-react";

/* Exemplos ilustrativos para as telas da LP. Números e julgados são fictícios. */
type Example = {
  tese: string;
  area: string;
  verdict: "Positiva" | "Neutra";
  pct: number;
  summary: string;
  julgados: { tribunal: string; orgao: string; data: string; lado: "Favorável" | "Contrário" }[];
  acordaos: { tribunal: string; orgao: string; ementa: string; lado: "Favorável" | "Contrário" }[];
  plano: string[];
  mapa: { orgao: string; pct: number }[];
};

const EXAMPLES: Example[] = [
  {
    tese: "Horas extras de motorista com jornada controlada por rastreador",
    area: "Trabalhista",
    verdict: "Positiva",
    pct: 72,
    summary: "Predomina o entendimento de que o rastreamento permite controlar a jornada e afasta a exceção do art. 62, I, da CLT.",
    julgados: [
      { tribunal: "TST", orgao: "3ª Turma", data: "set/2025", lado: "Favorável" },
      { tribunal: "TRT-2", orgao: "8ª Turma", data: "jul/2025", lado: "Favorável" },
      { tribunal: "TRT-15", orgao: "4ª Câmara", data: "mai/2025", lado: "Contrário" },
    ],
    acordaos: [
      { tribunal: "TST · 3ª Turma", orgao: "Recurso de Revista", ementa: "Rastreamento por satélite viabiliza o controle da jornada externa.", lado: "Favorável" },
      { tribunal: "TRT-15 · 4ª Câmara", orgao: "Recurso Ordinário", ementa: "Rastreador usado só para segurança da carga não comprova controle.", lado: "Contrário" },
    ],
    plano: ["Provar o uso do rastreador para gestão da rota", "Afastar o art. 62, I, com prova da fiscalização", "Pedir a apuração da jornada pelos relatórios"],
    mapa: [
      { orgao: "TST", pct: 81 },
      { orgao: "TRT-2", pct: 74 },
      { orgao: "TRT-15", pct: 46 },
    ],
  },
  {
    tese: "Dano moral por negativação após quitação da dívida",
    area: "Cível",
    verdict: "Positiva",
    pct: 88,
    summary: "Predomina o dano moral presumido quando a negativação é mantida após o pagamento, com divergência no valor da indenização.",
    julgados: [
      { tribunal: "STJ", orgao: "4ª Turma", data: "ago/2025", lado: "Favorável" },
      { tribunal: "TJSP", orgao: "22ª Câm. Dir. Privado", data: "jun/2025", lado: "Favorável" },
      { tribunal: "TJMG", orgao: "12ª Câm. Cível", data: "abr/2025", lado: "Favorável" },
    ],
    acordaos: [
      { tribunal: "STJ · 4ª Turma", orgao: "Recurso Especial", ementa: "Manutenção indevida do nome em cadastro gera dano moral in re ipsa.", lado: "Favorável" },
      { tribunal: "TJSP · 22ª Câmara", orgao: "Apelação Cível", ementa: "Valor reduzido diante de negativações anteriores legítimas.", lado: "Contrário" },
    ],
    plano: ["Comprovar a data da quitação e da baixa", "Sustentar o dano presumido com o STJ", "Antecipar a tese da negativação preexistente"],
    mapa: [
      { orgao: "STJ", pct: 92 },
      { orgao: "TJSP", pct: 85 },
      { orgao: "TJMG", pct: 79 },
    ],
  },
];

type Phase = "typing" | "searching" | "done";

function reducedMotion() {
  return typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/* Ciclo compartilhado pelas duas telas: digita a tese, pesquisa, mostra o resultado e troca de exemplo. */
function useCycle() {
  const [idx, setIdx] = useState(0);
  const [phase, setPhase] = useState<Phase>("done");
  const [typed, setTyped] = useState(EXAMPLES[0]!.tese.length);

  useEffect(() => {
    if (reducedMotion()) return;
    let cancelled = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const wait = (ms: number) => new Promise<void>((r) => timers.push(setTimeout(r, ms)));

    (async () => {
      let i = 0;
      await wait(2500);
      while (!cancelled) {
        i = (i + 1) % EXAMPLES.length;
        const text = EXAMPLES[i]!.tese;
        setIdx(i);
        setPhase("typing");
        for (let n = 0; n <= text.length && !cancelled; n++) {
          setTyped(n);
          await wait(28);
        }
        if (cancelled) break;
        setPhase("searching");
        await wait(1400);
        if (cancelled) break;
        setPhase("done");
        await wait(6500);
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  return { ex: EXAMPLES[idx]!, phase, typed };
}

function Chrome({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-(--shadow-screen)">
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-3">
        <span className="size-2.5 rounded-full bg-input" />
        <span className="size-2.5 rounded-full bg-input" />
        <span className="size-2.5 rounded-full bg-input" />
        <span className="ml-3 truncate text-xs font-medium text-muted-foreground">{title}</span>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function Label({ icon: Icon, children }: { icon: typeof Search; children: ReactNode }) {
  return (
    <div className="mb-3 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
      <Icon className="size-3.5" /> {children}
    </div>
  );
}

function SideTag({ lado }: { lado: "Favorável" | "Contrário" }) {
  return lado === "Favorável" ? (
    <span className="shrink-0 rounded-full bg-success/15 px-2 py-0.5 text-[10px] font-semibold text-success">Favorável</span>
  ) : (
    <span className="shrink-0 rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-semibold text-primary">Contrário</span>
  );
}

function Searching({ text }: { text: string }) {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-dashed border-border px-4 py-6 text-sm text-muted-foreground">
      <Loader2 className="size-4 animate-spin text-primary" /> {text}
    </div>
  );
}

function Appear({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <div className="screen-in" style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function QuickScreen() {
  const { ex, phase, typed } = useCycle();
  const showing = phase === "done";
  return (
    <Chrome title="suatese.ai · Consulta Rápida">
      <Label icon={Search}>Consulta Rápida</Label>
      <div className="flex items-start gap-2 rounded-xl border border-border bg-secondary px-3 py-2.5 text-[13px] leading-snug text-foreground">
        <span className="mt-0.5 shrink-0 rounded bg-card px-1.5 py-0.5 text-[10px] font-semibold text-muted-foreground">{ex.area}</span>
        <span className="min-h-[2.5em]">
          {ex.tese.slice(0, typed)}
          {phase === "typing" && <span className="caret ml-px inline-block h-3.5 w-px translate-y-0.5 bg-primary" />}
        </span>
      </div>

      <div className="mt-4 min-h-[268px]">
        {phase === "searching" && <Searching text="Pesquisando em +18 milhões de decisões…" />}
        {phase === "typing" && <Searching text="Aguardando a tese…" />}
        {showing && (
          <div key={ex.tese}>
            <Appear>
              <div className="rounded-xl border border-border bg-accent p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    <Scale className="size-4 text-primary" /> Viabilidade da tese
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-semibold text-success">
                    <CheckCircle2 className="size-3" /> {ex.verdict}
                  </span>
                </div>
                <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-card">
                  <div className="bar-grow h-full rounded-full bg-success" style={{ width: `${ex.pct}%` }} />
                </div>
                <p className="mt-2 text-[11px] text-muted-foreground">
                  <b className="text-foreground">{ex.pct}%</b> dos julgados favoráveis
                </p>
                <p className="mt-2 text-[12px] leading-snug text-foreground">{ex.summary}</p>
              </div>
            </Appear>
            <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Julgados para conferir</div>
            <ul className="mt-1 divide-y divide-border">
              {ex.julgados.map((j, i) => (
                <li key={i}>
                  <Appear delay={250 + i * 180}>
                    <div className="flex items-center justify-between gap-3 py-2.5">
                      <div className="min-w-0 text-[12px]">
                        <div className="font-semibold text-foreground">{j.tribunal} · {j.orgao}</div>
                        <div className="text-muted-foreground">{j.data}</div>
                      </div>
                      <div className="flex items-center gap-2">
                        <SideTag lado={j.lado} />
                        <Link2 className="size-4 shrink-0 text-primary" />
                      </div>
                    </div>
                  </Appear>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      <p className="mt-2 text-[10px] text-muted-foreground">Exemplo ilustrativo.</p>
    </Chrome>
  );
}

export function DeepScreen() {
  const { ex, phase } = useCycle();
  const showing = phase === "done";
  return (
    <Chrome title="suatese.ai · Pesquisa Profunda">
      <Label icon={Layers}>Pesquisa Profunda</Label>
      <div className="min-h-[330px]">
        {!showing && <Searching text={phase === "typing" ? "Aguardando a tese…" : "Consultando tribunais ao vivo…"} />}
        {showing && (
          <div key={ex.tese}>
            <div className="grid gap-3 sm:grid-cols-2">
              {ex.acordaos.map((a, i) => (
                <Appear key={i} delay={i * 160}>
                  <div className="h-full rounded-xl border border-border p-3">
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
                        <FileText className="size-3.5 text-primary" /> Acórdão-chave
                      </span>
                      <SideTag lado={a.lado} />
                    </div>
                    <div className="text-[11px] font-medium text-muted-foreground">{a.tribunal} · {a.orgao}</div>
                    <p className="mt-1 text-[12px] leading-snug text-foreground">{a.ementa}</p>
                  </div>
                </Appear>
              ))}
            </div>

            <Appear delay={380}>
              <div className="mt-3 rounded-xl border border-border p-3">
                <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
                  <ShieldCheck className="size-3.5 text-primary" /> Plano de sustentação
                </div>
                {ex.plano.map((p, n) => (
                  <div key={n} className="flex items-start gap-2 py-1 text-[12px] leading-snug text-foreground">
                    <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">{n + 1}</span>
                    {p}
                  </div>
                ))}
              </div>
            </Appear>

            <Appear delay={560}>
              <div className="mt-3 rounded-xl border border-border p-3">
                <div className="mb-2 flex items-center justify-between gap-2 text-[11px] font-semibold text-foreground">
                  <span className="flex items-center gap-1.5"><GitBranch className="size-3.5 text-primary" /> Mapa de divergência</span>
                  <span className="font-medium text-muted-foreground">% favorável</span>
                </div>
                {ex.mapa.map((m) => (
                  <div key={m.orgao} className="flex items-center gap-2 py-0.5 text-[11px]">
                    <span className="w-12 shrink-0 font-medium text-muted-foreground">{m.orgao}</span>
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                      <div className={`bar-grow h-full rounded-full ${m.pct >= 60 ? "bg-success" : "bg-primary"}`} style={{ width: `${m.pct}%` }} />
                    </div>
                    <span className="w-8 text-right font-semibold text-foreground">{m.pct}%</span>
                    {m.pct < 60 && <AlertTriangle className="size-3 text-primary" />}
                  </div>
                ))}
              </div>
            </Appear>
          </div>
        )}
      </div>
      <p className="mt-2 text-[10px] text-muted-foreground">Exemplo ilustrativo.</p>
    </Chrome>
  );
}
