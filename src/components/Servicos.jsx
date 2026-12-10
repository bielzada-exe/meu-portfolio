
import {
  Code,
  Monitor,
  Terminal,
  Layers
} from "lucide-react";

import { FaFigma } from "react-icons/fa";

const servicos = [
  {
    titulo: "Desenvolvimento Web",
    descricao: "Criação de aplicações web modernas e responsivas.",
    Icone: Monitor
  },
  {
    titulo: "Desenvolvimento Front-end",
    descricao: "Interfaces utilizando React, JavaScript, HTML e CSS.",
    Icone: Code
  },
  {
    titulo: "Programação em Python",
    descricao: "Desenvolvimento de soluções utilizando Python.",
    Icone: Terminal
  },
  {
    titulo: "Design com Figma",
    descricao: "Criação de layouts, protótipos e interfaces no Figma.",
    Icone: FaFigma
  },
  {
    titulo: "Criação de Interfaces",
    descricao: "Desenvolvimento de experiências visuais intuitivas.",
    Icone: Layers
  }
];

function Servicos() {
  return (
    <section className="servicos" id="services">
      <h2>Meus <span>Serviços</span></h2>

      <div className="servicos-container">
        {servicos.map((servico, index) => {
          const Icone = servico.Icone;

          return (
            <div className="servico-card" key={index}>
              <Icone size={40} />

              <h3>{servico.titulo}</h3>

              <p>{servico.descricao}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Servicos;
