
import { useState } from "react";
import manual from "../assets/manual-estudante.png";
import cineflix from "../assets/cineflix.png";
import futquiz from "../assets/futquiz.png";

const projetos = [
  {
    titulo: "Manual de Sobrevivência do Estudante",
    descricao:
      "Plataforma digital para ajudar estudantes a encontrar informações, orientações e serviços acadêmicos.",
    imagem: manual,
    tecnologias: ["React", "JavaScript", "CSS"],
    categoria: "React",
    link: "https://manualestudante.vercel.app/",
  },
  {
    titulo: "CineFlix",
    descricao:
      "Aplicação de filmes com pesquisa e consulta de informações utilizando a API do TMDB.",
    imagem: cineflix,
    tecnologias: ["React", "API", "Tailwind CSS"],
    categoria: "API",
    link: "https://cineflix-umber.vercel.app/",
  },
  {
    titulo: "FutQuiz",
    descricao:
      "Quiz interativo de futebol com perguntas sobre jogadores, clubes e Copas do Mundo.",
    imagem: futquiz,
    tecnologias: ["HTML", "CSS", "JavaScript"],
    categoria: "JavaScript",
    link: "https://futquiz-six.vercel.app/",
  },
];

function Projetos() {
  const [filtro, setFiltro] = useState("Todos");

  const projetosFiltrados =
    filtro === "Todos"
      ? projetos
      : projetos.filter((projeto) => projeto.categoria === filtro);

  return (
    <section className="projetos" id="projects">
      <div className="projetos-titulo">
        <span>TRABALHOS RECENTES</span>
        <h2>Meus Projetos</h2>
      </div>

      <div className="projetos-filtros">
        {["Todos", "React", "API", "JavaScript"].map((item) => (
          <button
            key={item}
            className={filtro === item ? "filtro ativo" : "filtro"}
            onClick={() => setFiltro(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="projetos-container">
        {projetosFiltrados.map((projeto) => (
          <div className="projeto-card" key={projeto.titulo}>
            <div className="projeto-img">
              <img src={projeto.imagem} alt={projeto.titulo} />
            </div>

            <h3>{projeto.titulo}</h3>
            <p>{projeto.descricao}</p>

            <div className="projeto-tecnologias">
              {projeto.tecnologias.map((tecnologia) => (
                <span key={tecnologia}>{tecnologia}</span>
              ))}
            </div>

            <a
              href={projeto.link}
              target="_blank"
              rel="noreferrer"
              className="projeto-link"
            >
              Ver projeto ↗
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projetos;
