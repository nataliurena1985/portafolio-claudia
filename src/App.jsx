import "./App.css";
import { useEffect, useState } from "react";
import ClipLoader from "react-spinners/ClipLoader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Loader corto opcional; se desactiva por defecto para evitar pantalla en blanco si falla algo.
  }, []);

  if (loading) {
    return (
      <div className="app-loader" role="status" aria-live="polite" aria-label="Cargando portfolio">
        <div className="app-loader__inner">
          <ClipLoader color="#5ab0ff" size={56} speedMultiplier={0.9} />
          <p className="app-loader__text">Cargando portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
