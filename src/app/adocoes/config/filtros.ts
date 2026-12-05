import type { FiltroConfig } from "@/components/FilterBar";
import { opcoesStatusAdocao } from "@/data/adocao";

export const filtros: FiltroConfig[] = [
  {
    nome: "status",
    rotulo: "Status",
    tipo: "opcoes",
    opcoes: [{ valor: "", rotulo: "Todos" }, ...opcoesStatusAdocao],
  },
  { nome: "animalId", rotulo: "ID do animal", tipo: "texto" },
  { nome: "adotanteId", rotulo: "ID do adotante", tipo: "texto" },
];
