"use client";

import { useState } from "react";
import type { FieldValues } from "react-hook-form";
import FormModal from "@/components/FormModal";
import FormBuilder, { type Campo } from "@/components/FormBuilder";
import { useAbrigos } from "@/hooks/useAbrigos";
import { atualizarAnimal, criarAnimal } from "@/services/animais/animais";
import { mensagemDeErro } from "@/lib/erros";
import {
  animalParaApi,
  animalParaApiEdicao,
  animalParaFormulario,
  opcoesCastrado,
  opcoesEspecie,
  opcoesPorte,
  opcoesStatus,
  type Animal,
  type ValoresAnimal,
} from "@/data/animal";

type AnimalFormModalProps = {
  animal?: Animal;
  aoSalvar: () => void;
};

const valoresNovoAnimal: ValoresAnimal = {
  nome: "",
  especie: "cachorro",
  porte: "MEDIO",
  idadeMeses: "",
  raca: "",
  castrado: "false",
  abrigoId: "",
  status: "DISPONIVEL",
};

export default function AnimalFormModal({ animal, aoSalvar }: AnimalFormModalProps) {
  return (
    <FormModal
      title={animal ? `Editar animal: ${animal.nome}` : "Novo animal"}
      triggerText={animal ? "Editar" : "Adicionar animal"}
      triggerVariant={animal ? "outline" : "default"}
    >
      {(setOpen) => <FormularioAnimal animal={animal} aoSalvar={aoSalvar} setOpen={setOpen} />}
    </FormModal>
  );
}

type FormularioAnimalProps = AnimalFormModalProps & {
  setOpen: (aberto: boolean) => void;
};

function FormularioAnimal({ animal, aoSalvar, setOpen }: FormularioAnimalProps) {
  const [enviando, setEnviando] = useState(false);
  const [erroApi, setErroApi] = useState<string | null>(null);
  const { data: abrigos } = useAbrigos({ limit: 50 });

  const opcoesAbrigo =
    abrigos?.abrigos.map((abrigo) => ({ valor: abrigo.id, rotulo: abrigo.nome })) ?? [];

  const campos: Campo[] = [
    { nome: "nome", rotulo: "Nome", tipo: "texto", placeholder: "Digite o nome", regras: { required: "Nome é obrigatório" } },
    { nome: "especie", rotulo: "Espécie", tipo: "radio", opcoes: opcoesEspecie, regras: { required: "Escolha a espécie" } },
    { nome: "porte", rotulo: "Porte", tipo: "radio", opcoes: opcoesPorte, regras: { required: "Escolha o porte" } },
    {
      nome: "idadeMeses",
      rotulo: "Idade em meses",
      tipo: "numero",
      regras: {
        required: "Informe a idade em meses",
        pattern: { value: /^\d+$/, message: "Use um número inteiro" },
      },
    },
    { nome: "raca", rotulo: "Raça (opcional)", tipo: "texto" },
    { nome: "castrado", rotulo: "Castrado", tipo: "radio", opcoes: opcoesCastrado, regras: { required: "Informe se é castrado" } },
  ];

  if (!animal) {
    campos.push({
      nome: "abrigoId",
      rotulo: "Abrigo",
      tipo: "radio",
      opcoes: opcoesAbrigo,
      regras: { required: "Escolha um abrigo" },
    });
  }

  campos.push({ nome: "status", rotulo: "Status", tipo: "radio", opcoes: opcoesStatus });

  async function salvar(valores: FieldValues) {
    const dados = valores as ValoresAnimal;
    setEnviando(true);
    setErroApi(null);

    try {
      if (animal) {
        await atualizarAnimal(animal.id, animalParaApiEdicao(dados, animal.status));
      } else {
        await criarAnimal(animalParaApi(dados));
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
      valoresIniciais={animal ? animalParaFormulario(animal) : valoresNovoAnimal}
      onEnviar={salvar}
      enviando={enviando}
      erroApi={erroApi}
    />
  );
}