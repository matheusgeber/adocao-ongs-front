import type { Campo } from "@/components/FormsBuilder";
import { opcoesCategoriaPergunta } from "@/data/pergunta";

export const camposPergunta: Campo[] = [
    {
        nome: "texto",
        rotulo: "Pergunta",
        tipo: "texto",
        placeholder: "Texto da pergunta",
        regras: {
            validate: (valor) => String(valor ?? "").trim().length > 0 || "Informe o texto da pergunta",
        },
    },
    {
        nome: "categoria",
        rotulo: "Categoria",
        tipo: "radio",
        opcoes: opcoesCategoriaPergunta,
        regras: { required: "Escolha a categoria" },
    },
    {
        nome: "peso",
        rotulo: "Peso",
        tipo: "numero",
        placeholder: "Número inteiro, ex.: 3",
        regras: {
            validate: (valor) => {
                const numero = Number(valor);
                return (
                    (String(valor ?? "").trim() !== "" && Number.isInteger(numero) && numero >= 1) ||
                    "O peso deve ser um número inteiro maior que zero"
                );
            },
        },
    },
    {
        nome: "ativa",
        rotulo: "Situação",
        tipo: "radio",
        opcoes: [
            { valor: "true", rotulo: "Ativa" },
            { valor: "false", rotulo: "Inativa" },
        ],
        regras: { required: "Informe se a pergunta está ativa" },
    },
];