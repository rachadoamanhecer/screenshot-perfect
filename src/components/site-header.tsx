import { Link } from "@tanstack/react-router";

import { BrandMark } from "@/components/brand-mark";
import { useAuth } from "@/hooks/use-auth";

const linkClass =
  "whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium text-pitch-foreground/75 transition-colors hover:bg-pitch-foreground/10 hover:text-pitch-foreground";
const activeProps = { className: "bg-pitch-foreground/15 text-pitch-foreground" };

export function SiteHeader() {
  const { isAdmin } = useAuth();

  return (
    <header className="sticky top-0 z-40 bg-pitch text-pitch-foreground shadow-md">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 lg:flex-row lg:items-center lg:justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <BrandMark className="size-10 shrink-0 rounded-xl ring-1 ring-pitch-foreground/20" />
          <span className="min-w-0">
            <span className="block truncate font-display text-2xl font-bold uppercase leading-none tracking-wide">
              Racha do Amanhecer
            </span>
            <span className="block text-xs text-pitch-foreground/65">
              Jogadores, partidas e rankings
            </span>
          </span>
        </Link>
        <nav aria-label="Principal" className="-mx-4 flex gap-1 overflow-x-auto px-4 lg:mx-0 lg:px-0">
          <Link to="/" className={linkClass} activeProps={activeProps} activeOptions={{ exact: true }}>
            Dashboard
          </Link>
          <Link to="/jogadores" className={linkClass} activeProps={activeProps}>
            Jogadores
          </Link>
          {isAdmin && (
            <Link to="/registrar-partida" className={linkClass} activeProps={activeProps}>
              Registrar Partida
            </Link>
          )}
          <Link to="/partidas" className={linkClass} activeProps={activeProps}>
            Histórico de Partidas
          </Link>
          <Link to="/rankings" className={linkClass} activeProps={activeProps}>
            Rankings
          </Link>
          <Link to="/admin" className={linkClass} activeProps={activeProps}>
            Administração
          </Link>
        </nav>
      </div>
    </header>
  );
}
