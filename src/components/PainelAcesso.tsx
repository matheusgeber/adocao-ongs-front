import { PawPrint } from "lucide-react";
import { lilita } from "@/lib/fontes";

type Props = {
  titulo: string;
  subtitulo: string;
  children: React.ReactNode;
};

// fundo azul com a marca à esquerda e o cartão branco à direita (login e cadastro)
export default function PainelAcesso({ titulo, subtitulo, children }: Props) {
  return (
    <div className="flex h-full items-center justify-center bg-[#2b357d] px-6 py-16">
      <div className="grid w-full max-w-5xl items-center gap-12 md:grid-cols-2">
        <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#f5e50f]">
            <PawPrint className="h-10 w-10 text-[#2b357d]" />
          </div>
          <h1 className={`${lilita.className} text-5xl text-[#f5e50f] md:text-6xl`}>
            Adoção ONGs
          </h1>
          <p className="max-w-sm text-lg text-[#c9cef5]">
            Animais, abrigos, adotantes e adoções da sua ONG num lugar só.
          </p>
        </div>

        <div className="w-full max-w-md justify-self-center rounded-[20px] bg-white p-8 shadow-md">
          <div className="mb-6 text-center">
            <h2 className={`${lilita.className} text-3xl text-[#2b357d]`}>{titulo}</h2>
            <p className="text-sm text-slate-500">{subtitulo}</p>
          </div>

          {children}
        </div>
      </div>
    </div>
  );
}
