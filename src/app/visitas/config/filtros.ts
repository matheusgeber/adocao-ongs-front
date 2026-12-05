import type { FiltroConfig } from "@/components/FilterBar";
import { opcoesStatusVisita } from "@/data/visita";

export const filtros: FiltroConfig[] = [
  {
    nome: "status",
    rotulo: "Status",
    tipo: "opcoes",
    opcoes: [{ valor: "", rotulo: "Todos" }, ...opcoesStatusVisita],
  },
  { nome: "data", rotulo: "Dia da visita", tipo: "data" },
];
