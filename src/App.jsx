import "./App.css";
import About from "./components/About";
import Experiences from "./components/Experiences";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Training from "./components/Trainings";

function App() {
  return (
    <>
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Skills></Skills>
      <Services></Services>
      <Experiences></Experiences>
      <Training></Training>
      <Projects></Projects>
    </>
  );
}

export default App;
