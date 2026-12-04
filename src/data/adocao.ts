import { limparFiltros } from "@/lib/filtros";
import { formatarStatusAdocao } from "@/lib/formatters";
import type { AnimalApi } from "./animal";

export type StatusAdocao = "EM_ANALISE" | "APROVADA" | "REJEITADA" | "CONCLUIDA" | "CANCELADA";

export type Adocao = {
  id: string;
  dataSolicitacao: string;
  status: StatusAdocao;
  dataAprovacao: string | null;
  dataConclusao: string | null;
  adotanteId: string;
  animalId: string;
  animal: AnimalApi;
  adotante: { id: string; nome: string };
};

// adoções, visitas e acompanhamentos voltam da API nesse formato
export type ListaAdocoes = {
  dados: Adocao[];
  total: number;
  page: number;
  limit: number;
  totalPaginas: number;
};

export type FiltrosAdocao = {
  page?: number;
  limit?: number;
  status?: StatusAdocao | "";
  animalId?: string;
  adotanteId?: string;
};

export const opcoesStatusAdocao = (
  ["EM_ANALISE", "APROVADA", "REJEITADA", "CONCLUIDA", "CANCELADA"] as StatusAdocao[]
).map((valor) => ({ valor, rotulo: formatarStatusAdocao(valor) }));

export function filtrosAdocaoParaApi(filtros: FiltrosAdocao) {
  return limparFiltros(filtros);
}
