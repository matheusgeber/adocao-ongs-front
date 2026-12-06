"use client";

import type { FieldValues } from "react-hook-form";
import FormModal from "@/components/FormModal";
import FormBuilder from "@/components/FormsBuilder";
import { useEnvio } from "@/hooks/useEnvio";
import { camposPergunta } from "../config/campos";

type Props = {
    titulo: string;
    textoAbrir: string;
    triggerVariant?: "default" | "outline";
    valoresIniciais?: FieldValues;
    onSalvar: (valores: FieldValues) => Promise<void>;
};

export default function PerguntaFormModal({
    titulo,
    textoAbrir,
    triggerVariant = "default",
    valoresIniciais,
    onSalvar,
}: Props) {
    return (
        <FormModal title={titulo} triggerText={textoAbrir} triggerVariant={triggerVariant}>
            {(setOpen) => (
                <Formulario
                    valoresIniciais={valoresIniciais}
                    onSalvar={onSalvar}
                    onSucesso={() => setOpen(false)}
                />
            )}
        </FormModal>
    );
}

function Formulario({
    valoresIniciais,
    onSalvar,
    onSucesso,
}: {
    valoresIniciais?: FieldValues;
    onSalvar: (valores: FieldValues) => Promise<void>;
    onSucesso: () => void;
}) {
    const envio = useEnvio();

    return (
        <FormBuilder
            campos={camposPergunta}
            valoresIniciais={valoresIniciais}
            enviando={envio.enviando}
            erroApi={envio.erro}
            onEnviar={async (valores) => {
                const ok = await envio.enviar(() => onSalvar(valores));
                if (ok) onSucesso();
            }}
        />
    );
}