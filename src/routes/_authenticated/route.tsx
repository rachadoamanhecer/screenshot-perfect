import { Outlet, createFileRoute, redirect } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { useSignOut } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";

// Area do administrador. A sessao fica no navegador, por isso esta parte nao e renderizada no servidor.
export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    const { data } = await supabase.auth.getUser();
    if (!data.user) throw redirect({ to: "/auth" });
    const { data: isAdmin } = await supabase.rpc("registrar_acesso");
    return { isAdmin: isAdmin === true, email: data.user.email ?? "" };
  },
  component: AreaAdmin,
});

function AreaAdmin() {
  const { isAdmin, email } = Route.useRouteContext();
  const sair = useSignOut();

  if (!isAdmin) {
    return (
      <main className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="text-3xl font-bold uppercase">Acesso restrito</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          A conta {email} não é a do administrador. Você pode consultar jogadores, partidas e
          rankings normalmente.
        </p>
        <Button className="mt-6" variant="outline" onClick={() => void sair()}>
          Sair
        </Button>
      </main>
    );
  }

  return <Outlet />;
}
