import { limparFiltros } from "@/lib/filtros";
import { formatarTelefone } from "./ong";
import { RespostaPaginada, toPagina } from "./paginacao";

export type AdotanteApi = {
    id: string;
    nome: string;
    cpf: string;
    telefone: string;
    pontuacaoQuestionario: number;
    bloqueado: boolean;
    usuarioId: string;
};

export type Adotante = {
    id: string;
    nome: string;
    cpf: string;
    cpfFormatado: string;
    telefone: string;
    telefoneFormatado: string;
    pontuacaoQuestionario: number;
    bloqueado: boolean;
    status: string;
    usuarioId: string;
};

export type FiltrosAdotante = {
    page?: number;
    limit?: number;
    nome?: string;
    bloqueado?: "true" | "false" | "";
};

export type ValoresAdotante = {
    nome: string;
    cpf: string;
    telefone: string;
};

export const opcoesBloqueadoAdotante = [
    { valor: "", rotulo: "Todos" },
    { valor: "false", rotulo: "Liberados" },
    { valor: "true", rotulo: "Bloqueados" },
];

export function formatarCpf(cpf: string) {
    return cpf.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
}

export function toAdotante(adotante: AdotanteApi): Adotante {
    return {
        id: adotante.id,
        nome: adotante.nome,
        cpf: adotante.cpf,
        cpfFormatado: formatarCpf(adotante.cpf),
        telefone: adotante.telefone,
        telefoneFormatado: formatarTelefone(adotante.telefone),
        pontuacaoQuestionario: adotante.pontuacaoQuestionario,
        bloqueado: adotante.bloqueado,
        status: adotante.bloqueado ? "bloqueado" : "Liberado",
        usuarioId: adotante.usuarioId,
    };
}

export function toPaginaAdotantes(resposta: RespostaPaginada<AdotanteApi>) {
    return toPagina(resposta, toAdotante);
}

export function adotanteParaApi(valores: ValoresAdotante) {
    return {
        nome: valores.nome.trim(),
        cpf: valores.cpf.replace(/\D/g, ""),
        telefone: valores.telefone.replace(/\D/g, ""),
    };
}

export function filtrosAdotanteParaApi(filtros: FiltrosAdotante) {
    return limparFiltros(filtros);
}