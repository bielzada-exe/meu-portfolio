import avatar from "../assets/avatar.png";
import { FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";

function Home() {
  return (
    <section className="home" id="home">
      <div className="home-img">
        <img src={avatar} alt="Avatar de João Gabriel" />
      </div>

      <div className="home-content">
        <h1>
          Olá, eu sou <span>João Gabriel</span>
        </h1>

        <h3>
          Sou <span>Estudante de Engenharia da Computação</span>
        </h3>

        <p>
          Meu nome é João Gabriel Pereira dos Santos. Sou estudante
          de Engenharia da Computação no CEUMA e possuo formação
          técnica em Manutenção e Suporte em Informática. Tenho
          interesse em desenvolvimento web, programação e design
          de interfaces. Estou sempre buscando aprender novas
          tecnologias e desenvolver minhas habilidades.
        </p>

        <div className="social-icons">
          <a
            href="https://github.com/bielzada-exe"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.instagram.com/j.g4briell"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <FaInstagram />
          </a>

          <a
            href="mailto:bielzadadev@gmail.com"
            aria-label="E-mail"
          >
            <FaEnvelope />
          </a>
        </div>

        <a href="#contact" className="btn">
          Entre em contato
        </a>
      </div>
    </section>
  );
}

export default Home;