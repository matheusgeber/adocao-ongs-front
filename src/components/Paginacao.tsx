"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

type Props = {
  pagina: number;
  totalPaginas: number;
  total: number;
  onMudarPagina: (pagina: number) => void;
};

export default function Paginacao({ pagina, totalPaginas, total, onMudarPagina }: Props) {
  const primeira = pagina <= 1;
  const ultima = pagina >= totalPaginas;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 pt-4">
      <span className="text-sm text-slate-500">
        Página {pagina} de {totalPaginas} · {total} registro(s)
      </span>

      <div className="flex gap-2">
        <button
          onClick={() => onMudarPagina(pagina - 1)}
          disabled={primeira}
          className="flex items-center gap-1 rounded-full border-2 border-[#2b357d] px-4 py-1.5 text-sm font-bold text-[#2b357d] hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" />
          Anterior
        </button>
        <button
          onClick={() => onMudarPagina(pagina + 1)}
          disabled={ultima}
          className="flex items-center gap-1 rounded-full bg-[#f5e50f] px-4 py-1.5 text-sm font-bold text-[#2b357d] hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Próxima
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
