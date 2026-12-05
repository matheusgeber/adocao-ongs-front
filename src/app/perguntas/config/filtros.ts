import type { FiltroConfig } from "@/components/FilterBar";
import { opcoesAtivaPergunta, opcoesCategoriaPergunta } from "@/data/pergunta";

export const filtros: FiltroConfig[] = [
    {
        nome: "categoria",
        rotulo: "Categoria",
        tipo: "opcoes",
        opcoes: [{ valor: "", rotulo: "Todas" }, ...opcoesCategoriaPergunta],
    },
    {
        nome: "ativa",
        rotulo: "Situação",
        tipo: "opcoes",
        opcoes: opcoesAtivaPergunta,
    },
];