
function Projetos() {
  return (
    <section className="projetos" id="projects">
      <h2>Meus <span>Projetos</span></h2>

      <div className="projetos-container">

        <div className="projeto-card">
          <div className="projeto-img">
            <img
              src="https://placehold.co/600x350/111111/b74b4b?text=Manual+do+Estudante"
              alt="Manual de Sobrevivência do Estudante"
            />
          </div>

          <h3>Manual de Sobrevivência do Estudante</h3>

          <p>
            Plataforma digital desenvolvida para ajudar estudantes
            a encontrar informações, orientações e serviços
            acadêmicos, facilitando a rotina universitária.
          </p>

          <div className="projeto-tecnologias">
            <span>React</span>
            <span>JavaScript</span>
            <span>CSS</span>
          </div>

          <a
            href="https://manualestudante.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            Ver projeto
          </a>
        </div>

        <div className="projeto-card">
          <div className="projeto-img">
            <img
              src="https://placehold.co/600x350/111111/b74b4b?text=CineFlix"
              alt="CineFlix"
            />
          </div>

          <h3>CineFlix</h3>

          <p>
            Aplicação de filmes com pesquisa e consulta de
            informações, utilizando a API do TMDB.
          </p>

          <div className="projeto-tecnologias">
            <span>React</span>
            <span>API</span>
            <span>Tailwind CSS</span>
          </div>

          <a
            href="https://cineflix-umber.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            Ver projeto
          </a>
        </div>

        <div className="projeto-card">
          <div className="projeto-img">
            <img
              src="https://placehold.co/600x350/111111/b74b4b?text=Meu+Portfolio"
              alt="Meu portfólio"
            />
          </div>

          <h3>Meu Portfólio</h3>

          <p>
            Meu portfólio pessoal desenvolvido para apresentar
            minhas habilidades, formação e projetos.
          </p>

          <div className="projeto-tecnologias">
            <span>React</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>

          <a href="#home" className="btn">
            Ver projeto
          </a>
        </div>

      </div>
    </section>
  );
}

export default Projetos;
