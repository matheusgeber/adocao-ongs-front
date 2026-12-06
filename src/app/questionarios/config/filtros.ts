import type { FiltroConfig } from "@/components/FilterBar";
import { opcoesPontuacaoMinima } from "@/data/questionario";

export const filtros: FiltroConfig[] = [
    { nome: "adotanteId", rotulo: "ID do adotante", tipo: "texto" },
    {
        nome: "pontuacaoMinima",
        rotulo: "Nota mínima",
        tipo: "opcoes",
        opcoes: opcoesPontuacaoMinima,
    },
];