import type { FiltroConfig } from "@/components/FilterBar";

export const filtros: FiltroConfig[] = [
  { nome: "nome", rotulo: "Nome", tipo: "texto" },
  { nome: "cidade", rotulo: "Cidade", tipo: "texto" },
];

export type FiltrosOngs = {
  nome: string;
  cidade: string;
};
