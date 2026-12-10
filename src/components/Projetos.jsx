function Projetos() {
  return (
    <section className="projetos" id="projects">
      <h2>Meus <span>Projetos</span></h2>

      <div className="projetos-container">
        <div className="projeto-card">
          <h3>Manual de Sobrevivência do Estudante</h3>

          <p>
            Plataforma digital desenvolvida para ajudar estudantes
            a encontrar informações, orientações e serviços
            acadêmicos, facilitando a rotina universitária.
          </p>

          <a
            href="https://manualestudante.vercel.app/"
            target="_blank"
            rel="noreferrer"
            className="btn"
          >
            Ver projeto
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projetos;