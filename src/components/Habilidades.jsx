
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaPython,
  FaFigma
} from "react-icons/fa";

const habilidades = [
  { nome: "HTML", nivel: "Conhecimentos em desenvolvimento", Icone: FaHtml5 },
  { nome: "CSS", nivel: "Conhecimentos em desenvolvimento", Icone: FaCss3Alt },
  { nome: "JavaScript", nivel: "Conhecimentos em desenvolvimento", Icone: FaJs },
  { nome: "React", nivel: "Conhecimentos em desenvolvimento", Icone: FaReact },
  { nome: "Python", nivel: "Conhecimentos em desenvolvimento", Icone: FaPython },
  { nome: "Figma", nivel: "Conhecimentos em desenvolvimento", Icone: FaFigma }
];

function Habilidades() {
  return (
    <section className="habilidades" id="skills">
      <h2>Minhas <span>Habilidades</span></h2>

      <div className="habilidades-container">
        {habilidades.map((habilidade, index) => {
          const Icone = habilidade.Icone;

          return (
            <div className="habilidade-card" key={index}>
              <Icone className="habilidade-icone" />
              <h3>{habilidade.nome}</h3>
              <p>{habilidade.nivel}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Habilidades;
