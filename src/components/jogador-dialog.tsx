import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import { JogadorCampos } from "@/components/jogador-campos";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { salvarJogador } from "@/lib/jogador-cadastro";
import {
  validarCadastro,
  type CadastroDados,
  type CadastroValores,
  type JogadorTotais,
} from "@/lib/racha";
import { RACHA_KEY } from "@/lib/racha-queries";

/** Cadastro e edicao de qualquer jogador pelo administrador. */
export function JogadorDialog({
  jogador,
  onClose,
}: {
  jogador: JogadorTotais | null;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const [valores, setValores] = useState<CadastroValores>({
    nome: jogador?.nome ?? "",
    apelido: jogador?.apelido ?? "",
    posicao: jogador?.posicao ?? "",
    numero_camisa: jogador?.numero_camisa?.toString() ?? "",
    pe_preferido: jogador?.pe_preferido ?? "",
  });
  const [foto, setFoto] = useState<File | null>(null);
  const [ativo, setAtivo] = useState(jogador?.ativo ?? true);

  const salvar = useMutation({
    mutationFn: (dados: CadastroDados) =>
      salvarJogador({
        id: jogador?.id ?? null,
        dados,
        foto,
        fotoPathAtual: jogador?.foto_path ?? null,
        ativo,
        vincularConta: false,
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: RACHA_KEY });
      toast.success(jogador ? "Jogador atualizado." : "Jogador cadastrado.");
      onClose();
    },
    onError: () => toast.error("Não foi possível salvar o jogador."),
  });

  return (
    <Dialog open onOpenChange={(aberto) => !aberto && onClose()}>
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{jogador ? "Editar jogador" : "Cadastrar jogador"}</DialogTitle>
          <DialogDescription>
            Os totais são calculados automaticamente a partir das partidas.
          </DialogDescription>
        </DialogHeader>
        <form
          className="grid gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            const r = validarCadastro(valores);
            if ("erro" in r) toast.error(r.erro);
            else salvar.mutate(r.dados);
          }}
        >
          <JogadorCampos
            valores={valores}
            onChange={setValores}
            fotoAtual={jogador?.foto_url ?? null}
            foto={foto}
            onFoto={setFoto}
          />
          <div className="flex items-center justify-between rounded-lg border p-3">
            <Label htmlFor="jogador-ativo">Jogador ativo</Label>
            <Switch id="jogador-ativo" checked={ativo} onCheckedChange={setAtivo} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={salvar.isPending}>
              {salvar.isPending ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
