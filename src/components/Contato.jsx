import { FaGithub, FaInstagram, FaEnvelope } from "react-icons/fa";

function Contato() {
  return (
    <section className="contato" id="contact">
      <h2>Entre em <span>Contato</span></h2>

      <p>Vamos conversar sobre tecnologia e projetos!</p>

      <div className="contato-icons">
        <a href="https://github.com/bielzada-exe" target="_blank" rel="noreferrer">
          <FaGithub />
        </a>

        <a href="https://www.instagram.com/j.g4briell" target="_blank" rel="noreferrer">
          <FaInstagram />
        </a>

        <a href="mailto:bielzadadev@gmail.com">
          <FaEnvelope />
        </a>
      </div>
    </section>
  );
}

export default Contato;