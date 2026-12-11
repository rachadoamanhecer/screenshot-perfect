// Regras e tipos do Racha do Amanhecer (seguros para navegador e servidor).

export const POSICOES = [
  "Goleiro",
  "Zagueiro",
  "Lateral",
  "Volante",
  "Meio-campo",
  "Atacante",
] as const;
export type Posicao = (typeof POSICOES)[number];

export interface JogadorTotais {
  id: string;
  nome: string;
  posicao: string;
  ativo: boolean;
  partidas: number;
  gols: number;
  assistencias: number;
  faltas: number;
  km_percorridos: number;
  gols_sofridos: number;
  defesas_dificeis: number;
}

export interface PartidaResumo {
  id: string;
  data_partida: string;
  descricao: string | null;
  jogadores: number;
  gols: number;
  assistencias: number;
}

export interface Lancamento {
  jogador_id: string;
  gols: number;
  assistencias: number;
  faltas: number;
  km_percorridos: number;
  gols_sofridos: number;
  defesas_dificeis: number;
}

export interface LancamentoDetalhe extends Lancamento {
  nome: string;
  posicao: string;
  ativo: boolean;
}

export interface PartidaDetalhe {
  id: string;
  data_partida: string;
  descricao: string | null;
  lancamentos: LancamentoDetalhe[];
}

export interface HistoricoItem extends Lancamento {
  partida_id: string;
  data_partida: string;
  descricao: string | null;
}

export interface JogadorDetalhe {
  jogador: JogadorTotais;
  historico: HistoricoItem[];
}

export interface ResumoGeral {
  jogadores: JogadorTotais[];
  totalPartidas: number;
}

export const ehGoleiro = (posicao: string) => posicao === "Goleiro";

const porNome = (a: JogadorTotais, b: JogadorTotais) => a.nome.localeCompare(b.nome, "pt-BR");

/** Top 3 por um total acumulado. Inativos e quem ainda nao pontuou ficam fora. */
function top3(jogadores: JogadorTotais[], campo: "gols" | "assistencias"): JogadorTotais[] {
  return jogadores
    .filter((j) => j.ativo && j[campo] > 0)
    .sort((a, b) => b[campo] - a[campo] || a.partidas - b.partidas || porNome(a, b))
    .slice(0, 3);
}

export const topArtilheiros = (jogadores: JogadorTotais[]) => top3(jogadores, "gols");
export const topAssistentes = (jogadores: JogadorTotais[]) => top3(jogadores, "assistencias");

export const mediaGolsSofridos = (j: JogadorTotais) =>
  j.partidas > 0 ? j.gols_sofridos / j.partidas : 0;

/**
 * Goleiros ativos com ao menos uma partida: menos gols sofridos primeiro;
 * no empate, menor media de gols sofridos por partida.
 */
export function topGoleiros(jogadores: JogadorTotais[]): JogadorTotais[] {
  return jogadores
    .filter((j) => j.ativo && ehGoleiro(j.posicao) && j.partidas >= 1)
    .sort(
      (a, b) =>
        a.gols_sofridos - b.gols_sofridos ||
        mediaGolsSofridos(a) - mediaGolsSofridos(b) ||
        b.defesas_dificeis - a.defesas_dificeis ||
        porNome(a, b),
    )
    .slice(0, 3);
}

/** Numero inteiro nao negativo; vazio vale 0; invalido retorna null. */
export function parseInteiro(texto: string): number | null {
  const t = texto.trim();
  if (t === "") return 0;
  if (!/^\d{1,4}$/.test(t)) return null;
  return Number(t);
}

/** Quilometros nao negativos com ate 2 casas decimais (virgula ou ponto). */
export function parseKm(texto: string): number | null {
  const t = texto.trim().replace(",", ".");
  if (t === "") return 0;
  if (!/^\d{1,4}(\.\d{1,2})?$/.test(t)) return null;
  return Number(t);
}

export function formatKm(valor: number): string {
  return `${valor.toLocaleString("pt-BR", { maximumFractionDigits: 2 })} km`;
}

/** "2026-12-11" -> "11/12/2026", sem depender de fuso horario. */
export function formatData(iso: string): string {
  const [ano, mes, dia] = iso.split("-");
  if (!ano || !mes || !dia) return iso;
  return `${dia}/${mes}/${ano}`;
}

export function somar(jogadores: JogadorTotais[], campo: keyof Lancamento & keyof JogadorTotais) {
  return jogadores.reduce((total, j) => total + Number(j[campo]), 0);
}
