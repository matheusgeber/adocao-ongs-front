"use client";

import { useState } from "react";
import type { FieldValues } from "react-hook-form";
import FormModal from "@/components/FormModal";
import FormBuilder, { type Campo } from "@/components/FormBuilder";
import { useAnimais } from "@/hooks/useAnimais";
import { atualizarRegistroSaude, criarRegistroSaude } from "@/services/registros-saude/registros-saude";
import { mensagemDeErro } from "@/lib/erros";
import {
  opcoesTipoRegistro,
  registroParaApi,
  registroParaApiEdicao,
  registroParaFormulario,
  type RegistroSaude,
  type ValoresRegistro,
} from "@/data/registro-saude";

type RegistroSaudeFormModalProps = {
  registro?: RegistroSaude;
  animalId?: string;
  aoSalvar: () => void;
};

export default function RegistroSaudeFormModal({
  registro,
  animalId,
  aoSalvar,
}: RegistroSaudeFormModalProps) {
  return (
    <FormModal
      title={registro ? "Editar registro de saúde" : "Novo registro de saúde"}
      triggerText={registro ? "Editar" : "Adicionar registro"}
      triggerVariant={registro ? "outline" : "default"}
    >
      {(setOpen) => (
        <FormularioRegistro
          registro={registro}
          animalId={animalId}
          aoSalvar={aoSalvar}
          setOpen={setOpen}
        />
      )}
    </FormModal>
  );
}

type FormularioRegistroProps = RegistroSaudeFormModalProps & {
  setOpen: (aberto: boolean) => void;
};

function FormularioRegistro({ registro, animalId, aoSalvar, setOpen }: FormularioRegistroProps) {
  const [enviando, setEnviando] = useState(false);
  const [erroApi, setErroApi] = useState<string | null>(null);
  const { data: animais } = useAnimais({ limit: 50 });

  const campos: Campo[] = [
    { nome: "tipo", rotulo: "Tipo", tipo: "radio", opcoes: opcoesTipoRegistro, regras: { required: "Escolha o tipo" } },
    { nome: "descricao", rotulo: "Descrição", tipo: "texto", placeholder: "Ex.: V10, reforço anual", regras: { required: "Descrição é obrigatória" } },
    { nome: "data", rotulo: "Data", tipo: "data", regras: { required: "Informe a data" } },
  ];

  if (!registro && !animalId) {
    campos.push({
      nome: "animalId",
      rotulo: "Animal",
      tipo: "radio",
      opcoes: animais?.animais.map((animal) => ({ valor: animal.id, rotulo: animal.nome })) ?? [],
      regras: { required: "Escolha um animal" },
    });
  }

  const valoresIniciais: ValoresRegistro = registro
    ? registroParaFormulario(registro)
    : {
        tipo: "VACINA",
        descricao: "",
        data: new Date().toLocaleDateString("en-CA"),
        animalId: animalId ?? "",
      };

  async function salvar(valores: FieldValues) {
    const dados = valores as ValoresRegistro;
    setEnviando(true);
    setErroApi(null);

    try {
      if (registro) {
        await atualizarRegistroSaude(registro.id, registroParaApiEdicao(dados));
      } else {
        await criarRegistroSaude(registroParaApi({ ...dados, animalId: animalId ?? dados.animalId }));
      }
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
      valoresIniciais={valoresIniciais}
      onEnviar={salvar}
      enviando={enviando}
      erroApi={erroApi}
    />
  );
}