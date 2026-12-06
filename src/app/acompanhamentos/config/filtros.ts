import type { FiltroConfig } from "@/components/FilterBar";
import { opcoesStatusAcompanhamento } from "@/data/acompanhamento";

export const filtros: FiltroConfig[] = [
  {
    nome: "status",
    rotulo: "Status",
    tipo: "opcoes",
    opcoes: [{ valor: "", rotulo: "Todos" }, ...opcoesStatusAcompanhamento],
  },
  {
    nome: "atrasado",
    rotulo: "Prazo",
    tipo: "opcoes",
    // na API, atrasado=true traz os vencidos que ainda não foram registrados
    opcoes: [
      { valor: "", rotulo: "Todos" },
      { valor: "true", rotulo: "Vencidos" },
    ],
  },
];
