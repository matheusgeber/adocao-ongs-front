"use client";

import { useState } from "react";
import type { FieldValues } from "react-hook-form";
import FormModal from "@/components/FormModal";
import FormBuilder, { type Campo } from "@/components/FormBuilder";
import { atualizarAbrigo, criarAbrigo } from "@/services/abrigos/abrigos";
import { mensagemDeErro } from "@/lib/erros";
import {
  abrigoParaApi,
  abrigoParaFormulario,
  type Abrigo,
  type ValoresAbrigo,
} from "@/data/abrigo";

type AbrigoFormModalProps = {
  abrigo?: Abrigo;
  aoSalvar: () => void;
};

const campos: Campo[] = [
  { nome: "nome", rotulo: "Nome", tipo: "texto", placeholder: "Digite o nome", regras: { required: "Nome é obrigatório" } },
  { nome: "cidade", rotulo: "Cidade", tipo: "texto", placeholder: "Digite a cidade", regras: { required: "Cidade é obrigatória" } },
  {
    nome: "capacidade",
    rotulo: "Capacidade",
    tipo: "numero",
    regras: {
      required: "Informe a capacidade",
      pattern: { value: /^[1-9]\d*$/, message: "Informe um número inteiro maior que zero" },
    },
  },
];

export default function AbrigoFormModal({ abrigo, aoSalvar }: AbrigoFormModalProps) {
  return (
    <FormModal
      title={abrigo ? `Editar abrigo: ${abrigo.nome}` : "Novo abrigo"}
      triggerText={abrigo ? "Editar" : "Adicionar abrigo"}
      triggerVariant={abrigo ? "outline" : "default"}
    >
      {(setOpen) => <FormularioAbrigo abrigo={abrigo} aoSalvar={aoSalvar} setOpen={setOpen} />}
    </FormModal>
  );
}

type FormularioAbrigoProps = AbrigoFormModalProps & {
  setOpen: (aberto: boolean) => void;
};

function FormularioAbrigo({ abrigo, aoSalvar, setOpen }: FormularioAbrigoProps) {
  const [enviando, setEnviando] = useState(false);
  const [erroApi, setErroApi] = useState<string | null>(null);

  async function salvar(valores: FieldValues) {
    const dados = abrigoParaApi(valores as ValoresAbrigo);
    setEnviando(true);
    setErroApi(null);

    try {
      if (abrigo) {
        await atualizarAbrigo(abrigo.id, dados);
      } else {
        await criarAbrigo(dados);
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
      valoresIniciais={abrigo ? abrigoParaFormulario(abrigo) : { nome: "", cidade: "", capacidade: "" }}
      onEnviar={salvar}
      enviando={enviando}
      erroApi={erroApi}
    />
  );
}