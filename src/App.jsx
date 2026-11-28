import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div className="app-shell">
      <div className="app-grid" aria-hidden="true" />
      <div className="app-glow app-glow--violet" aria-hidden="true" />
      <div className="app-glow app-glow--cyan" aria-hidden="true" />
      <div className="site-main">
        <Navbar />
        <About />
        <Skills />
        <Experience />
        <Work />
        <Education />
        <Contact />
      </div>
      <Footer />
    </div>
  );
};

export default App;
