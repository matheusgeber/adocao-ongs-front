import { formatarStatusAdocao, formatarStatusAnimal } from "@/lib/formatters";

type Props = { status: string; };

const VERDE = "bg-[#dff5e3] text-[#14632b]";
const AMARELO = "bg-[#fff6b0] text-[#5c4a00]";
const AZUL = "bg-[#e2e5ff] text-[#2b357d]";
const VERMELHO = "bg-[#fde4e1] text-[#b42318]";
const CINZA = "bg-slate-100 text-slate-600";

const cores: Record<string, string> = {
    DISPONIVEL: VERDE,
    APROVADA: VERDE,
    CONCLUIDA: VERDE,
    REALIZADO: VERDE,
    REALIZADA: VERDE,
    EM_PROCESSO: AMARELO,
    EM_ANALISE: AMARELO,
    PENDENTE: AMARELO,
    ADOTADO: AZUL,
    ATRASADO: VERMELHO,
    REJEITADA: VERMELHO,
    CANCELADA: VERMELHO,
    BLOQUEADO: VERMELHO,
    ATIVA: VERDE,
    ATIVO: VERDE,
    REVISADO: VERDE,
};

function chaveDoStatus(status: string) {
    return status
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim()
        .replace(/\s+/g, "_")
        .toUpperCase();
}

function nomeAmigavel(status: string) {
    const texto = status.replace(/_/g, " ").toLowerCase();
    const generico = texto.charAt(0).toUpperCase() + texto.slice(1);

    const candidatos = [formatarStatusAnimal(status), formatarStatusAdocao(status)];
    return candidatos.find((nome) => nome !== generico) ?? generico;
}

export default function StatusBadge({ status }: Props) {
    const cor = cores[chaveDoStatus(status)] ?? CINZA;

    return (
        <span
            className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${cor}`}
        >
            {nomeAmigavel(status)}
        </span>
    );
}