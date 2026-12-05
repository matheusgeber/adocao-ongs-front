import { Button } from "@/components/ui/button";

type EstadoDaListaProps = {
  carregando: boolean;
  erro: string | null;
  vazio: boolean;
  mensagemVazio: string;
  onTentarDeNovo: () => void;
};

export default function EstadoDaLista({
  carregando,
  erro,
  vazio,
  mensagemVazio,
  onTentarDeNovo,
}: EstadoDaListaProps) {
  if (carregando) {
    return <p className="py-6 text-center font-bold text-[#2b357d]">Carregando...</p>;
  }

  if (erro) {
    return (
      <div className="flex flex-col items-center gap-2 rounded-2xl bg-red-100 py-4">
        <p className="font-bold text-red-800">{erro}</p>
        <Button variant="outline" onClick={onTentarDeNovo}>
          Tentar de novo
        </Button>
      </div>
    );
  }

  if (vazio) {
    return <p className="py-6 text-center text-[#2b357d]">{mensagemVazio}</p>;
  }

  return null;
}