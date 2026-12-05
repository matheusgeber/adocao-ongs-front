"use client";

<<<<<<< HEAD
import { useState } from "react";
import DataTable from "@/components/DataTable";
import { useUsuarios } from "@/hooks/useUsuarios";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import { columns } from "./config/columns";

export default function UsuariosPage() {
  const [pagina, setPagina] = useState(1);
  const { data, isLoading, error, refetch } = useUsuarios({ page: pagina, limit: 10 });
=======
import Link from "next/link";
import DataTable from "@/components/DataTable";
import FilterBar from "@/components/FilterBar";
import FormModal from "@/components/FormModal";
import FormBuilder from "@/components/FormsBuilder";
import { Button } from "@/components/ui/button";
import { useUsuarios } from "@/hooks/useUsuarios";
import { useOngs } from "@/hooks/useOngs";
import { useFiltrosUrl } from "@/hooks/useFiltrosUrl";
import { useEnvio } from "@/hooks/useEnvio";
import { mensagemDeErro } from "@/lib/erros";
import { lilita } from "@/lib/fontes";
import type { CriarUsuarioPayload } from "@/services/usuarios/usuarios.service";
import { columns } from "./config/columns";
import { filtros, paraParams, type FiltrosUsuarios } from "./config/filtros";
import { camposCriar } from "./config/campos";

export default function UsuariosPage() {
  const url = useFiltrosUrl<FiltrosUsuarios>(["perfil", "ativo"]);
  const { data, isLoading, error, refetch, criar } = useUsuarios({
    page: url.pagina,
    limit: url.limite,
    ...paraParams(url.filtros),
  });
  const { data: ongs } = useOngs({ limit: 100 });
  const cadastro = useEnvio();

  const opcoesOng = ongs?.itens.map((ong) => ({ valor: ong.id, rotulo: ong.nome })) ?? [];
>>>>>>> origin/main

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className={`${lilita.className} text-4xl text-[#2b357d]`}>Usuários</h1>
        <div className="mt-2 h-1 w-12 rounded-full bg-[#f5e50f]" />
      </div>

<<<<<<< HEAD
=======
      <FilterBar
        filtros={filtros}
        valores={url.filtros}
        onAplicar={url.aplicarFiltros}
        onLimpar={url.limparFiltros}
      />

>>>>>>> origin/main
      <DataTable
        columns={columns}
        data={data?.itens ?? []}
        carregando={isLoading}
        erro={error ? mensagemDeErro(error) : null}
        onTentarDeNovo={() => refetch()}
<<<<<<< HEAD
=======
        viewAction={(usuario) => (
          <Button
            asChild
            variant="outline"
            className="rounded-full border-2 border-[#2b357d] font-bold text-[#2b357d]"
          >
            <Link href={`/usuarios/${usuario.id}`}>Visualizar</Link>
          </Button>
        )}
>>>>>>> origin/main
        paginacao={
          data && {
            pagina: data.pagina,
            totalPaginas: data.totalPaginas,
            total: data.total,
<<<<<<< HEAD
            onMudarPagina: setPagina,
          }
        }
      />
=======
            onMudarPagina: url.mudarPagina,
          }
        }
      >
        <FormModal title="Novo usuário" triggerText="Adicionar">
          {(setOpen) => (
            <FormBuilder
              campos={camposCriar(opcoesOng)}
              enviando={cadastro.enviando}
              erroApi={cadastro.erro}
              textoBotao="Cadastrar"
              onEnviar={async (valores) => {
                const payload = valores as CriarUsuarioPayload;
                if (payload.perfil !== "VOLUNTARIO") delete payload.ongId;
                const ok = await cadastro.enviar(() => criar(payload));
                if (ok) setOpen(false);
              }}
            />
          )}
        </FormModal>
      </DataTable>
>>>>>>> origin/main
    </div>
  );
}
