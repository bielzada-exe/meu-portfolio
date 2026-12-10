import logo from "../assets/jg-logo.png";

function Header() {
  return (
    <header className="header">
      <a href="#home" className="logo">
        <img src={logo} alt="JG.dev" />
      </a>

      <nav>
        <a href="#home">Início</a>
        <a href="#services">Serviços</a>
        <a href="#skills">Habilidades</a>
        <a href="#education">Formação</a>
        <a href="#experience">Experiência</a>
        <a href="#projects">Projetos</a>
        <a href="#contact">Contato</a>
      </nav>
    </header>
  );
}

export default Header;