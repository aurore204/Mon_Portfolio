import { Container } from "@mui/material";
import Navbar from "./components/Navbar";
import Header from "./components/Header";
import About from "./components/About";
import Experience from "./components/Experience";
import Formation from "./components/Formation";
import Skills from "./components/Skills";
import Projects from "./components/Projets";
import Contact from "./components/Contacts";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Header />
      <About />
      <Experience />
      <Formation />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;

