import { limparFiltros } from "@/lib/filtros";
import type { Adocao } from "./adocao";
import { toPagina, type RespostaPaginada } from "./paginacao";

export type StatusVisita = "AGENDADA" | "REALIZADA";

export type Visita = {
  id: string;
  dataAgendada: string;
  status: StatusVisita;
  observacao: string | null;
  adocaoId: string;
  voluntarioId: string;
  adocao: Adocao;
  voluntario: { id: string; email: string };
};

export type FiltrosVisita = {
  page?: number;
  limit?: number;
  status?: StatusVisita | "";
  data?: string;
};

export type ValoresVisita = {
  adocaoId: string;
  voluntarioId: string;
  dataAgendada: string;
};

export const opcoesStatusVisita = [
  { valor: "AGENDADA", rotulo: "Agendada" },
  { valor: "REALIZADA", rotulo: "Realizada" },
];

export function visitaParaApi(valores: ValoresVisita) {
  return {
    adocaoId: valores.adocaoId,
    voluntarioId: valores.voluntarioId.trim(),
    // o input datetime-local vem sem fuso ("2026-12-10T14:00"); a API guarda em UTC
    dataAgendada: new Date(valores.dataAgendada).toISOString(),
  };
}

export function filtrosVisitaParaApi(filtros: FiltrosVisita) {
  return limparFiltros(filtros);
}

export function toPaginaVisitas(resposta: RespostaPaginada<Visita>) {
  return toPagina(resposta, (visita) => visita);
}
