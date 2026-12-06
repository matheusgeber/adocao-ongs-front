import type { Campo } from "@/components/FormsBuilder";

export const camposRevisao: Campo[] = [
    {
        nome: "pontuacao",
        rotulo: "Nota final (0 a 100)",
        tipo: "numero",
        placeholder: "Ex.: 80",
        regras: {
            validate: (valor) => {
                const numero = Number(valor);
                return (
                    (String(valor ?? "").trim() !== "" &&
                        Number.isInteger(numero) &&
                        numero >= 0 &&
                        numero <= 100) ||
                    "Informe uma nota inteira de 0 a 100"
                );
            },
        },
    },
    {
        nome: "observacaoOng",
        rotulo: "Observação (opcional)",
        tipo: "texto",
        placeholder: "Comentário da ONG sobre o questionário",
    },
];