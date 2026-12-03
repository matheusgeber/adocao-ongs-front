import { limparFiltros } from "@/lib/filtros";

export type AbrigoApi = {
  id: string;
  nome: string;
  cidade: string;
  capacidade: number;
  ongId: string;
};

export type Abrigo = AbrigoApi;

export type ListaAbrigosApi = {
  abrigos: AbrigoApi[];
  total: number;
};

export type FiltrosAbrigo = {
  page?: number;
  limit?: number;
  cidade?: string;
  ongId?: string;
};

export type ValoresAbrigo = {
  nome: string;
  cidade: string;
  capacidade: string | number;
};

export type AbrigoParaApi = {
  nome: string;
  cidade: string;
  capacidade: number;
};

export function abrigoParaApi(valores: ValoresAbrigo): AbrigoParaApi {
  return {
    nome: valores.nome.trim(),
    cidade: valores.cidade.trim(),
    capacidade: Number(valores.capacidade),
  };
}

export function abrigoParaFormulario(abrigo: Abrigo): ValoresAbrigo {
  return {
    nome: abrigo.nome,
    cidade: abrigo.cidade,
    capacidade: String(abrigo.capacidade),
  };
}

export function filtrosAbrigoParaApi(filtros: FiltrosAbrigo) {
  return limparFiltros(filtros);
}