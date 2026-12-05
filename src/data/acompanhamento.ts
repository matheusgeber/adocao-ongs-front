import { limparFiltros } from "@/lib/filtros";
import { formatarTipoAcompanhamento } from "@/lib/formatters";
import type { Adocao } from "./adocao";
import { toPagina, type RespostaPaginada } from "./paginacao";

export type TipoAcompanhamento = "DIAS_30" | "DIAS_90";
export type StatusAcompanhamento = "PENDENTE" | "REALIZADO" | "ATRASADO";

export type Acompanhamento = {
  id: string;
  tipo: TipoAcompanhamento;
  dataPrevista: string;
  dataRealizada: string | null;
  status: StatusAcompanhamento;
  observacao: string | null;
  adocaoId: string;
  adocao: Adocao;
};

export type FiltrosAcompanhamento = {
  page?: number;
  limit?: number;
  status?: StatusAcompanhamento | "";
  atrasado?: "true" | "false" | "";
};

export type ValoresAcompanhamento = {
  adocaoId: string;
  tipo: TipoAcompanhamento;
  observacao: string;
};

export const opcoesTipoAcompanhamento = (["DIAS_30", "DIAS_90"] as TipoAcompanhamento[]).map(
  (valor) => ({ valor, rotulo: formatarTipoAcompanhamento(valor) })
);

export const opcoesStatusAcompanhamento = [
  { valor: "PENDENTE", rotulo: "Pendente" },
  { valor: "REALIZADO", rotulo: "Realizado" },
  { valor: "ATRASADO", rotulo: "Atrasado" },
];

export function acompanhamentoParaApi(valores: ValoresAcompanhamento) {
  return {
    adocaoId: valores.adocaoId,
    tipo: valores.tipo,
    observacao: valores.observacao.trim() || undefined,
  };
}

export function filtrosAcompanhamentoParaApi(filtros: FiltrosAcompanhamento) {
  return limparFiltros(filtros);
}

export function toPaginaAcompanhamentos(resposta: RespostaPaginada<Acompanhamento>) {
  return toPagina(resposta, (acompanhamento) => acompanhamento);
}
