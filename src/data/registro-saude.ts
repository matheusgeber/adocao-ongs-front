import { limparFiltros } from "@/lib/filtros";
import { formatarTipoRegistro } from "@/lib/formatters";

export type TipoRegistro = "VACINA" | "CASTRACAO" | "CONSULTA";

export type RegistroSaudeApi = {
  id: string;
  tipo: string;
  descricao: string;
  data: string;
  animalId: string;
};

export type RegistroSaude = Omit<RegistroSaudeApi, "tipo"> & {
  tipo: TipoRegistro;
};

export type ListaRegistrosApi = {
  registros: RegistroSaudeApi[];
  total: number;
};

export type ListaRegistros = {
  registros: RegistroSaude[];
  total: number;
};

export type FiltrosRegistro = {
  page?: number;
  limit?: number;
  animalId?: string;
  tipo?: TipoRegistro | "";
};

export type ValoresRegistro = {
  tipo: string;
  descricao: string;
  data: string;
  animalId: string;
};

export type RegistroParaApi = {
  tipo: string;
  descricao: string;
  data: string;
  animalId: string;
};

export type RegistroParaApiEdicao = Omit<RegistroParaApi, "animalId">;

export const opcoesTipoRegistro = (["VACINA", "CASTRACAO", "CONSULTA"] as TipoRegistro[]).map(
  (valor) => ({ valor, rotulo: formatarTipoRegistro(valor) })
);

export function registroDaApi(registro: RegistroSaudeApi): RegistroSaude {
  return {
    ...registro,
    tipo: registro.tipo.toUpperCase() as TipoRegistro,
  };
}

export function listaRegistrosDaApi(resposta: ListaRegistrosApi): ListaRegistros {
  return {
    registros: resposta.registros.map(registroDaApi),
    total: resposta.total,
  };
}

export function registroParaApi(valores: ValoresRegistro): RegistroParaApi {
  return {
    tipo: valores.tipo.toUpperCase(),
    descricao: valores.descricao.trim(),
    data: valores.data,
    animalId: valores.animalId,
  };
}

export function registroParaApiEdicao(valores: ValoresRegistro): RegistroParaApiEdicao {
  return {
    tipo: valores.tipo.toUpperCase(),
    descricao: valores.descricao.trim(),
    data: valores.data,
  };
}

export function registroParaFormulario(registro: RegistroSaude): ValoresRegistro {
  return {
    tipo: registro.tipo,
    descricao: registro.descricao,
    data: registro.data.slice(0, 10),
    animalId: registro.animalId,
  };
}

export function filtrosRegistroParaApi(filtros: FiltrosRegistro) {
  return limparFiltros(filtros);
}