import type { ReactNode } from "react";
import { CheckCircle2, FileText, Link2, Scale, Search, Layers, GitBranch, ShieldCheck } from "lucide-react";

function Bar({ w, className = "" }: { w: string; className?: string }) {
  return <div className={`skeleton h-2 rounded-full ${className}`} style={{ width: w }} />;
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

export function QuickScreen() {
  return (
    <Chrome title="suatese.ai · Consulta Rápida">
      <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
        <Search className="size-3.5" /> Consulta Rápida
      </div>
      <div className="rounded-xl border border-border bg-accent p-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground">
            <Scale className="size-4 text-primary" /> Viabilidade da tese
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-semibold text-success">
            <CheckCircle2 className="size-3" /> Positiva
          </span>
        </div>
        <div className="mt-3 space-y-2">
          <Bar w="92%" />
          <Bar w="78%" />
        </div>
      </div>
      <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Julgados para conferir</div>
      <ul className="mt-2 divide-y divide-border">
        {[0, 1, 2].map((i) => (
          <li key={i} className="flex items-center justify-between gap-3 py-3">
            <div className="min-w-0 flex-1 space-y-2">
              <Bar w={`${60 - i * 8}%`} />
              <Bar w={`${40 + i * 6}%`} />
            </div>
            <Link2 className="size-4 shrink-0 text-primary" />
          </li>
        ))}
      </ul>
    </Chrome>
  );
}

export function DeepScreen() {
  return (
    <Chrome title="suatese.ai · Pesquisa Profunda">
      <div className="mb-4 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
        <Layers className="size-3.5" /> Pesquisa Profunda
      </div>
      <div className="grid grid-cols-2 gap-3">
        {[0, 1].map((i) => (
          <div key={i} className="rounded-xl border border-border p-3">
            <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
              <FileText className="size-3.5 text-primary" /> Acórdão-chave
            </div>
            <div className="space-y-1.5">
              <Bar w="90%" />
              <Bar w="70%" />
              <Bar w="80%" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 rounded-xl border border-border p-3">
        <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-foreground">
          <ShieldCheck className="size-3.5 text-primary" /> Plano de sustentação
        </div>
        {[1, 2, 3].map((n) => (
          <div key={n} className="flex items-center gap-2 py-1">
            <span className="grid size-4 place-items-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">{n}</span>
            <Bar w={`${85 - n * 12}%`} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-1.5 text-[11px] font-medium text-muted-foreground">
        <GitBranch className="size-3.5" /> Mapa de divergência
      </div>
    </Chrome>
  );
}
