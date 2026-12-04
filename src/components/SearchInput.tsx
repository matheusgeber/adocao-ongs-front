"use client";

import { useState } from "react";
import { Search, X } from "lucide-react";

type Props = {
  valor?: string;
  onBuscar: (texto: string) => void;
  placeholder?: string;
};

export default function SearchInput({
  valor = "",
  onBuscar,
  placeholder = "Buscar...",
}: Props) {
  const [texto, setTexto] = useState(valor);
  const [valorAnterior, setValorAnterior] = useState(valor);

  // se o valor mudar por fora (ex.: filtros limpos), o campo acompanha
  if (valor !== valorAnterior) {
    setValorAnterior(valor);
    setTexto(valor);
  }

  function buscar(e: React.FormEvent) {
    e.preventDefault();
    onBuscar(texto.trim());
  }

  function limpar() {
    setTexto("");
    onBuscar("");
  }

  return (
    <form
      onSubmit={buscar}
      className="flex h-10 w-full items-center rounded-full border border-slate-200 bg-white pl-4 pr-1 focus-within:border-[#2b357d]"
    >
      <input
        value={texto}
        onChange={(e) => setTexto(e.target.value)}
        placeholder={placeholder}
        className="flex-1 bg-transparent text-sm text-[#2b357d] outline-none placeholder:text-slate-400"
      />

      {texto && (
        <button
          type="button"
          onClick={limpar}
          aria-label="Limpar busca"
          className="rounded-full p-1.5 text-slate-400 hover:text-[#2b357d]"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      <button
        type="submit"
        aria-label="Buscar"
        className="rounded-full p-2 text-[#2b357d] hover:bg-slate-100"
      >
        <Search className="h-4 w-4" />
      </button>
    </form>
  );
}
