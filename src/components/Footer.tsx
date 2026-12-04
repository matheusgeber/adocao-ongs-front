import { PawPrint } from "lucide-react";

const equipe = ["Daniel Rangel", "Daniel Rodrigues", "Matheus Geber", "Joel Telles"];

export default function Footer() {
  return (
    <footer className="bg-[#2b357d] text-white">
      <div className="grid gap-8 px-8 py-8 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5e50f]">
              <PawPrint className="h-5 w-5 text-[#2b357d]" />
            </span>
            <span className="font-['Lilita_One'] text-xl">Adoção ONGs</span>
          </div>
          <p className="mt-3 text-sm">
            Sistema para ONGs cuidarem dos animais, dos adotantes e de cada adoção até o
            acompanhamento.
          </p>
        </div>

        <div>
          <h3 className="mb-2 font-['Lilita_One'] text-xl text-[#f5e50f]">Projeto</h3>
          <p className="text-sm">Trabalho de Programação Web</p>
          <p className="text-sm">CEFET/RJ, 2026</p>
        </div>

        <div>
          <h3 className="mb-2 font-['Lilita_One'] text-xl text-[#f5e50f]">Equipe</h3>
          {equipe.map((nome) => (
            <p key={nome} className="text-sm">
              {nome}
            </p>
          ))}
        </div>
      </div>

      <div className="border-t border-white/20 px-8 py-4 text-sm">
        Front-end em Next.js consumindo a API da P1.
      </div>
    </footer>
  );
}