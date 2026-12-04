"use client";

import { PawPrint } from "lucide-react";
import { lilita } from "@/lib/fontes";

type Props = {
  email: string;
  perfil: string;
  onSair: () => void;
};

export default function Header({ email, perfil, onSair }: Props) {
  return (
    <header className="flex h-16 w-full items-center justify-between bg-[#2b357d] px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5e50f]">
          <PawPrint className="h-5 w-5 text-[#2b357d]" />
        </div>
        <span className={`${lilita.className} text-2xl text-white`}>
          Adoção ONGs
        </span>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-white sm:inline">{email}</span>
        <span className="rounded-full bg-[#3d48a3] px-3 py-1 text-xs font-bold text-white">
          {perfil}
        </span>
        <button
          onClick={onSair}
          className="rounded-full bg-[#f5e50f] px-5 py-2 text-sm font-bold text-[#2b357d] hover:brightness-95"
        >
          Sair
        </button>
      </div>
    </header>
  );
}
