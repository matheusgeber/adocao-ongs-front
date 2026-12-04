"use client";

import { usePathname } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import { ITENS_MENU, ROTAS_PUBLICAS } from "@/routes/rotas";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  if (ROTAS_PUBLICAS.includes(pathname)) {
    return (
      <div className="flex min-h-screen flex-col">
        <main className="flex-1">{children}</main>
        <div>Footer do Rodrigues</div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div>Header do Rangel</div>

      <div className="flex flex-1">
        <Sidebar itens={ITENS_MENU} caminhoAtual={pathname} />
        <main className="flex-1 bg-background p-6">{children}</main>
      </div>

      <div>Footer do Rodrigues</div>
    </div>
  );
}
