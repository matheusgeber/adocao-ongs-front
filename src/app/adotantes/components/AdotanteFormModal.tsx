"use client";

import { useState } from "react";
import type { FieldValues } from "react-hook-form";
import FormModal from "@/components/FormModal";
import FormBuilder, { type Campo } from "@/components/FormBuilder";
import { mensagemDeErro } from "@/lib/erros";

function soDigitos(valor: unknown) {
    return String(valor ?? "").replace(/\D/g, "");
}

const campoNome: Campo = {
    nome: "nome",
    rotulo: "Nome",
    tipo: "texto",
    placeholder: "Nome completo",
    regras: {
        validate: (valor) => String(valor ?? "").trim().length > 0 || "Informe o nome",
    },
};

const campoCpf: Campo = {
    nome: "cpf",
    rotulo: "CPF",
    tipo: "texto",
    placeholder: "Somente números (11 dígitos)",
    maxLength: 11,
    regras: {
        validate: (valor) => soDigitos(valor).length === 11 || "O CPF deve ter 11 dígitos",
    },
};

const campoTelefone: Campo = {
    nome: "telefone",
    rotulo: "Telefone",
    tipo: "texto",
    placeholder: "DDD + número, somente números",
    maxLength: 11,
    regras: {
        validate: (valor) => {
            const tamanho = soDigitos(valor).length;
            return (tamanho >= 10 && tamanho <= 11) || "Informe o telefone com DDD";
        },
    },
};

const campoUsuarioId: Campo = {
    nome: "usuarioId",
    rotulo: "ID do usuário",
    tipo: "texto",
    placeholder: "Id do usuário que será o adotante",
    regras: {
        validate: (valor) => String(valor ?? "").trim().length > 0 || "Informe o id do usuário",
    },
};

type Props = {
    titulo: string;
    textoAbrir: string;
    triggerVariant?: "default" | "outline";
    valoresIniciais?: FieldValues;
    comUsuarioId?: boolean;
    onSalvar: (valores: FieldValues) => Promise<void>;
};

export default function AdotanteFormModal({
    titulo,
    textoAbrir,
    triggerVariant = "default",
    valoresIniciais,
    comUsuarioId = false,
    onSalvar,
}: Props) {
    const campos = comUsuarioId
        ? [campoNome, campoCpf, campoTelefone, campoUsuarioId]
        : [campoNome, campoCpf, campoTelefone];

    return (
        <FormModal title={titulo} triggerText={textoAbrir} triggerVariant={triggerVariant}>
            {(setOpen) => (
                <Formulario
                    campos={campos}
                    valoresIniciais={valoresIniciais}
                    onSalvar={onSalvar}
                    onSucesso={() => setOpen(false)}
                />
            )}
        </FormModal>
    );
}

function Formulario({
    campos,
    valoresIniciais,
    onSalvar,
    onSucesso,
}: {
    campos: Campo[];
    valoresIniciais?: FieldValues;
    onSalvar: (valores: FieldValues) => Promise<void>;
    onSucesso: () => void;
}) {
    const [enviando, setEnviando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    async function enviar(valores: FieldValues) {
        setEnviando(true);
        setErro(null);
        try {
            await onSalvar(valores);
            onSucesso();
        } catch (e) {
            setErro(mensagemDeErro(e));
        } finally {
            setEnviando(false);
        }
    }

    return (
        <FormBuilder
            campos={campos}
            valoresIniciais={valoresIniciais}
            onEnviar={enviar}
            enviando={enviando}
            erroApi={erro}
        />
    );
}