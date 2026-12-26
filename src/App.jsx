import "./App.css";

import { useState, useEffect } from "react";

import About from "./components/About";
import Experiences from "./components/Experiences";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Training from "./components/Trainings";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  // Default Theme = Navy
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "navy";
  });

  // Apply Theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("theme", theme);
  }, [theme]);

  // Toggle Theme
  const toggleTheme = () => {
    setTheme((previousTheme) => (previousTheme === "navy" ? "light" : "navy"));
  };

  return (
    <>
      <>
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main>
          <Hero />
          <About />
          <Skills />
          <Services />
          <Experiences />
          <Training />
          <Projects />
          <Contact />
        </main>

        <Footer theme={theme} />
      </>
    </>
  );
}

export default App;
