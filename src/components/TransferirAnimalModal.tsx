"use client";

import { useState } from "react";
import type { FieldValues } from "react-hook-form";
import FormModal from "@/components/FormModal";
import FormBuilder, { type Campo } from "@/components/FormBuilder";
import { useAbrigos } from "@/hooks/useAbrigos";
import { transferirAnimal } from "@/services/animais/animais";
import { mensagemDeErro } from "@/lib/erros";
import type { Animal } from "@/data/animal";

type TransferirAnimalModalProps = {
  animal: Animal;
  aoSalvar: () => void;
};

export default function TransferirAnimalModal({ animal, aoSalvar }: TransferirAnimalModalProps) {
  return (
    <FormModal
      title={`Transferir animal: ${animal.nome}`}
      triggerText="Transferir"
      triggerVariant="outline"
    >
      {(setOpen) => <FormularioTransferencia animal={animal} aoSalvar={aoSalvar} setOpen={setOpen} />}
    </FormModal>
  );
}

type FormularioTransferenciaProps = TransferirAnimalModalProps & {
  setOpen: (aberto: boolean) => void;
};

function FormularioTransferencia({ animal, aoSalvar, setOpen }: FormularioTransferenciaProps) {
  const [enviando, setEnviando] = useState(false);
  const [erroApi, setErroApi] = useState<string | null>(null);
  const { data: abrigos } = useAbrigos({ limit: 50 });

  const campos: Campo[] = [
    {
      nome: "abrigoId",
      rotulo: "Novo abrigo",
      tipo: "radio",
      opcoes: abrigos?.abrigos.map((abrigo) => ({ valor: abrigo.id, rotulo: abrigo.nome })) ?? [],
      regras: { required: "Escolha um abrigo" },
    },
  ];

  async function salvar(valores: FieldValues) {
    setEnviando(true);
    setErroApi(null);

    try {
      await transferirAnimal(animal.id, valores.abrigoId);
      aoSalvar();
      setOpen(false);
    } catch (erro) {
      setErroApi(mensagemDeErro(erro));
    } finally {
      setEnviando(false);
    }
  }

  return (
    <FormBuilder
      campos={campos}
      valoresIniciais={{ abrigoId: animal.abrigoId ?? "" }}
      onEnviar={salvar}
      enviando={enviando}
      erroApi={erroApi}
      textoBotao="Transferir"
    />
  );
}