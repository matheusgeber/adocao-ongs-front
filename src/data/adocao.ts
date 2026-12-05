import { limparFiltros } from "@/lib/filtros";
import { formatarStatusAdocao } from "@/lib/formatters";
import type { AnimalApi } from "./animal";
import { toPagina, type RespostaPaginada } from "./paginacao";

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

// a adoção já vem pronta da API; só deixa a página no mesmo formato dos outros módulos
export function toPaginaAdocoes(resposta: RespostaPaginada<Adocao>) {
  return toPagina(resposta, (adocao) => adocao);
}
