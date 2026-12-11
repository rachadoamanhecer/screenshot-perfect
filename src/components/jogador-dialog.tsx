import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { supabase } from "@/integrations/supabase/client";
import { POSICOES, ehGoleiro } from "@/lib/racha";
import { RACHA_KEY } from "@/lib/racha-queries";

export interface JogadorEditavel {
  id: string;
  nome: string;
  posicao: string;
  ativo: boolean;
}

export function JogadorDialog({
  jogador,
  onClose,
}: {
  jogador: JogadorEditavel | null;
  onClose: () => void;
}) {
  const queryClient = useQueryClient();
  const [nome, setNome] = useState(jogador?.nome ?? "");
  const [posicao, setPosicao] = useState(jogador?.posicao ?? "");
  const [ativo, setAtivo] = useState(jogador?.ativo ?? true);

  const salvar = useMutation({
    mutationFn: async () => {
      const dados = { nome: nome.trim(), posicao, ativo };
      const { error } = jogador
        ? await supabase.from("jogadores").update(dados).eq("id", jogador.id)
        : await supabase.from("jogadores").insert(dados);
      if (error) throw error;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: RACHA_KEY });
      toast.success(jogador ? "Jogador atualizado." : "Jogador cadastrado.");
      onClose();
    },
    onError: () => toast.error("Não foi possível salvar o jogador."),
  });

  const valido = nome.trim().length > 0 && nome.trim().length <= 120 && posicao !== "";

  return (
    <Dialog open onOpenChange={(aberto) => !aberto && onClose()}>
      <DialogContent>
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
            if (valido) salvar.mutate();
          }}
        >
          <div className="grid gap-1.5">
            <Label htmlFor="jogador-nome">Nome completo</Label>
            <Input
              id="jogador-nome"
              value={nome}
              maxLength={120}
              autoComplete="off"
              onChange={(e) => setNome(e.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="jogador-posicao">Posição</Label>
            <Select value={posicao} onValueChange={setPosicao}>
              <SelectTrigger id="jogador-posicao">
                <SelectValue placeholder="Selecione a posição" />
              </SelectTrigger>
              <SelectContent>
                {POSICOES.map((p) => (
                  <SelectItem key={p} value={p}>
                    {p}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {ehGoleiro(posicao) && (
              <p className="text-xs text-muted-foreground">
                Goleiros também recebem gols sofridos e defesas difíceis em cada partida.
              </p>
            )}
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <Label htmlFor="jogador-ativo">Jogador ativo</Label>
            <Switch id="jogador-ativo" checked={ativo} onCheckedChange={setAtivo} />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancelar
            </Button>
            <Button type="submit" disabled={!valido || salvar.isPending}>
              {salvar.isPending ? "Salvando..." : "Salvar"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
