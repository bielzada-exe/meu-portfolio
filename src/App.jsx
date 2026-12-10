import Header from "./components/Header";
import Home from "./components/Home";
import Servicos from "./components/Servicos";
import Habilidades from "./components/Habilidades";
import Formacao from "./components/Formacao";
import Experiencia from "./components/Experiencia";
import Projetos from "./components/Projetos";
import Contato from "./components/Contato";
import "./App.css";

function App() {
  return (
    <>
      <Header />
      <Home />
      <Servicos />
      <Habilidades />
      <Formacao />
      <Experiencia />
      <Projetos />
      <Contato />
    </>
  );
}

export default App;