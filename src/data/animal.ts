import { limparFiltros } from "@/lib/filtros";
import { formatarPorte, formatarStatusAnimal } from "@/lib/formatters";
import type { Abrigo, AbrigoApi } from "./abrigo";
import { registroDaApi, type RegistroSaude, type RegistroSaudeApi } from "./registro-saude";

export type Porte = "PEQUENO" | "MEDIO" | "GRANDE";
export type StatusAnimal = "DISPONIVEL" | "EM_PROCESSO" | "ADOTADO";

export type AnimalApi = {
  id: string;
  nome: string;
  especie: string;
  raca: string | null;
  porte: string;
  idadeMeses: number;
  status: string;
  castrado: boolean;
  ongId: string;
  abrigoId: string | null;
  abrigo?: AbrigoApi | null;
  registrosSaude?: RegistroSaudeApi[];
};

export type Animal = Omit<AnimalApi, "porte" | "status" | "abrigo" | "registrosSaude"> & {
  porte: Porte;
  status: StatusAnimal;
  abrigo?: Abrigo | null;
  registrosSaude?: RegistroSaude[];
};

export type ListaAnimaisApi = {
  animais: AnimalApi[];
  total: number;
};

export type ListaAnimais = {
  animais: Animal[];
  total: number;
};

export type FiltrosAnimal = {
  page?: number;
  limit?: number;
  especie?: string;
  porte?: Porte | "";
  status?: StatusAnimal | "";
  ongId?: string;
};

export type FiltrosAnimalApi = {
  page?: number;
  limit?: number;
  especie?: string;
  porte?: string;
  status?: string;
  ongId?: string;
};

export type ValoresAnimal = {
  nome: string;
  especie: string;
  porte: string;
  idadeMeses: string | number;
  raca?: string;
  castrado: string;
  abrigoId?: string;
  status?: string;
};

export type AnimalParaApi = {
  nome: string;
  especie: string;
  porte: string;
  idadeMeses: number;
  raca?: string;
  castrado: boolean;
  abrigoId: string;
  status?: string;
};

export type AnimalParaApiEdicao = Omit<AnimalParaApi, "abrigoId">;

export const opcoesEspecie = [
  { valor: "cachorro", rotulo: "Cachorro" },
  { valor: "gato", rotulo: "Gato" },
];

export const opcoesPorte = (["PEQUENO", "MEDIO", "GRANDE"] as Porte[]).map((valor) => ({
  valor,
  rotulo: formatarPorte(valor),
}));

export const opcoesStatus = (["DISPONIVEL", "EM_PROCESSO", "ADOTADO"] as StatusAnimal[]).map(
  (valor) => ({ valor, rotulo: formatarStatusAnimal(valor) })
);

export const opcoesCastrado = [
  { valor: "true", rotulo: "Sim" },
  { valor: "false", rotulo: "Não" },
];

function normalizarEspecie(especie: string): string {
  const chave = especie
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  return chave === "cao" ? "cachorro" : chave;
}

export function animalDaApi(animal: AnimalApi): Animal {
  return {
    ...animal,
    porte: animal.porte.toUpperCase() as Porte,
    status: animal.status.toUpperCase() as StatusAnimal,
    registrosSaude: animal.registrosSaude?.map(registroDaApi),
  };
}

export function listaAnimaisDaApi(resposta: ListaAnimaisApi): ListaAnimais {
  return {
    animais: resposta.animais.map(animalDaApi),
    total: resposta.total,
  };
}

export function animalParaApi(valores: ValoresAnimal): AnimalParaApi {
  return {
    nome: valores.nome.trim(),
    especie: valores.especie,
    porte: valores.porte.toLowerCase(),
    idadeMeses: Number(valores.idadeMeses),
    raca: valores.raca?.trim() ? valores.raca.trim() : undefined,
    castrado: valores.castrado === "true",
    abrigoId: valores.abrigoId ?? "",
    status: valores.status ? valores.status.toLowerCase() : undefined,
  };
}

export function animalParaApiEdicao(
  valores: ValoresAnimal,
  statusAtual?: string
): AnimalParaApiEdicao {
  const { abrigoId, ...resto } = animalParaApi(valores);
  void abrigoId;
  if (statusAtual && resto.status === statusAtual.toLowerCase()) {
    resto.status = undefined;
  }
  return resto;
}

export function animalParaFormulario(animal: Animal): ValoresAnimal {
  return {
    nome: animal.nome,
    especie: normalizarEspecie(animal.especie),
    porte: animal.porte,
    idadeMeses: String(animal.idadeMeses),
    raca: animal.raca ?? "",
    castrado: String(animal.castrado),
    abrigoId: animal.abrigoId ?? "",
    status: animal.status,
  };
}

export function filtrosAnimalParaApi(filtros: FiltrosAnimal): Partial<FiltrosAnimalApi> {
  return limparFiltros({
    ...filtros,
    porte: filtros.porte ? filtros.porte.toLowerCase() : undefined,
    status: filtros.status ? filtros.status.toLowerCase() : undefined,
  });
}