"use client";

import { usePathname, useRouter } from "next/navigation";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import { useAuth } from "@/contexts/AuthContext";
import { perfilLabels } from "@/data/usuario";
import RotaProtegida from "@/routes/RotaProtegida";
import { ITENS_MENU, itensDoPerfil, ROTAS_PUBLICAS } from "@/routes/rotas";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { usuario, sair } = useAuth();

  async function onSair() {
    await sair();
    router.push("/login");
  }

  if (ROTAS_PUBLICAS.includes(pathname)) {
    return (
      <div className="flex min-h-screen flex-col">
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    );
  }

  // perfis que podem ver a tela atual (também vale para /adocoes/123)
  const itemAtual = ITENS_MENU.find(
    (item) => item.caminho !== "/" && pathname.startsWith(item.caminho)
  );

  return (
    <div className="flex min-h-screen flex-col">
      <Header
        email={usuario?.email ?? ""}
        perfil={usuario ? perfilLabels[usuario.perfil] : ""}
        onSair={onSair}
      />

      <div className="flex flex-1">
        <Sidebar itens={usuario ? itensDoPerfil(usuario.perfil) : []} caminhoAtual={pathname} />
        <main className="flex-1 bg-background p-6">
          <RotaProtegida perfis={itemAtual?.perfis}>{children}</RotaProtegida>
        </main>
      </div>

      <Footer />
    </div>
  );
}
