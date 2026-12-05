"use client";

import Link from "next/link";
import { Menu, type LucideIcon } from "lucide-react";
import { useState } from "react";

type Props = {
  itens: { caminho: string; nome: string; icone: LucideIcon }[];
  caminhoAtual: string;
};

export default function Sidebar({ itens, caminhoAtual }: Props) {
  const [open, setOpen] = useState(true);

  return (
    <aside className="border-r bg-white">
      <div className="flex items-center gap-3 px-4 py-4">
        <button
          onClick={() => setOpen(!open)}
          className="rounded-md p-1 text-[#2b357d] hover:bg-blue-50"
          aria-label="Recolher menu"
        >
          <Menu className="h-5 w-5" />
        </button>
        {open && <span className="font-bold text-[#2b357d]">Menu</span>}
      </div>

      <nav className="flex flex-col gap-1 p-3">
        {itens.map(({ caminho, nome, icone: Icone }) => {
          // "/" só fica ativo na própria página; os outros também em /adocoes/123
          const ativo = caminho === "/" ? caminhoAtual === "/" : caminhoAtual.startsWith(caminho);

          return (
            <Link
              key={caminho}
              href={caminho}
              title={!open ? nome : undefined}
              className={`flex items-center gap-3 rounded-full px-3 py-2 text-sm font-medium text-[#2b357d] ${
                ativo ? "bg-[#f5e50f]" : "hover:bg-blue-50"
              }`}
            >
              <Icone className="h-4 w-4 flex-shrink-0" />
              {open && <span className="whitespace-nowrap">{nome}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
