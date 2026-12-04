type OpcaoFiltro = {
  valor: string;
  rotulo: string;
};

type FiltroPilulasProps = {
  opcoes: OpcaoFiltro[];
  valorAtual: string;
  onMudar: (valor: string) => void;
};

export default function FiltroPilulas({ opcoes, valorAtual, onMudar }: FiltroPilulasProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {opcoes.map((opcao) => (
        <button
          key={opcao.valor}
          type="button"
          onClick={() => onMudar(opcao.valor)}
          className={`rounded-full border-2 px-4 py-1 text-sm font-bold ${
            valorAtual === opcao.valor
              ? "border-[#2b357d] bg-[#2b357d] text-white"
              : "border-[#e5e7f0] bg-white text-[#2b357d]"
          }`}
        >
          {opcao.rotulo}
        </button>
      ))}
    </div>
  );
}