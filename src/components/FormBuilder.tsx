"use client";

import { useForm, type FieldValues, type RegisterOptions } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export type OpcaoCampo = {
  valor: string;
  rotulo: string;
};

export type Campo = {
  nome: string;
  rotulo: string;
  tipo: "texto" | "numero" | "data" | "dataHora" | "email" | "senha" | "radio";
  opcoes?: OpcaoCampo[];
  regras?: RegisterOptions;
  placeholder?: string;
  maxLength?: number;
};

type FormBuilderProps = {
  campos: Campo[];
  valoresIniciais?: FieldValues;
  onEnviar: (valores: FieldValues) => void | Promise<void>;
  enviando?: boolean;
  erroApi?: string | null;
  textoBotao?: string;
};

const tiposHtml = {
  texto: "text",
  numero: "number",
  data: "date",
  dataHora: "datetime-local",
  email: "email",
  senha: "password",
};

export default function FormBuilder({
  campos,
  valoresIniciais,
  onEnviar,
  enviando = false,
  erroApi,
  textoBotao = "Salvar",
}: FormBuilderProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: valoresIniciais });

  return (
    <form onSubmit={handleSubmit(onEnviar)} className="flex flex-col gap-1">
      {campos.map((campo) => {
        const erro = errors[campo.nome]?.message as string | undefined;

        return (
          <div key={campo.nome} className="flex flex-col gap-1">
            <Label htmlFor={campo.nome} className="font-bold text-[#2b357d]">
              {campo.rotulo}
            </Label>

            {campo.tipo === "radio" ? (
              <div className="flex flex-wrap gap-2">
                {campo.opcoes?.map((opcao) => (
                  <label
                    key={opcao.valor}
                    className="flex cursor-pointer items-center gap-2 rounded-full border-2 border-[#e5e7f0] px-4 py-2 text-sm font-bold text-[#2b357d]"
                  >
                    <input type="radio" value={opcao.valor} {...register(campo.nome, campo.regras)} />
                    {opcao.rotulo}
                  </label>
                ))}
              </div>
            ) : (
              <Input
                id={campo.nome}
                type={tiposHtml[campo.tipo]}
                placeholder={campo.placeholder}
                maxLength={campo.maxLength}
                className={`rounded-full border-2 px-4 ${erro ? "border-red-700" : "border-[#e5e7f0]"}`}
                {...register(campo.nome, campo.regras)}
              />
            )}

            <p className="min-h-5 text-sm font-bold text-red-700">{erro}</p>
          </div>
        );
      })}

      {erroApi && (
        <p role="alert" className="text-sm font-bold text-red-700">
          {erroApi}
        </p>
      )}

      <Button
        type="submit"
        disabled={enviando}
        className="w-full rounded-full bg-[#f5e50f] font-bold text-[#2b357d] hover:bg-[#e6d70e]"
      >
        {enviando ? "Salvando..." : textoBotao}
      </Button>
    </form>
  );
}