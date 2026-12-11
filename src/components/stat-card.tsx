import type { LucideIcon } from "lucide-react";

export function StatCard({
  rotulo,
  valor,
  icone: Icone,
  destaque = false,
}: {
  rotulo: string;
  valor: string;
  icone: LucideIcon;
  destaque?: boolean;
}) {
  return (
    <div className="relative overflow-hidden rounded-xl border bg-card p-4 shadow-card">
      <div
        className={`mb-3 inline-flex size-9 items-center justify-center rounded-lg ${
          destaque ? "bg-sun text-sunrise-foreground" : "bg-secondary text-primary"
        }`}
      >
        <Icone className="size-5" aria-hidden="true" />
      </div>
      <p className="font-display text-4xl font-bold leading-none tabular-nums text-foreground">
        {valor}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{rotulo}</p>
    </div>
  );
}
