import { useEffect } from "react";
import { ThemeProvider } from "./data/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Publications from "./components/Publications";
import EducationPage from "./pages/EducationPage";
import ContactPage from "./pages/ContactPage";
import Footer from "./components/Footer";
import ThemePicker from "./components/ThemePicker";
import BackToTop from "./components/BackToTop";

function App() {
  // Smooth-scroll for any nav / anchor click, with navbar height offset
  useEffect(() => {
    const handleClick = (e) => {
      const link = e.target.closest('a[href^="#"]');
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#" || href.length < 2) return;
      const el = document.querySelector(href);
      if (!el) return;
      e.preventDefault();
      const navHeight = 84;
      const top = el.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top, behavior: "smooth" });
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return (
    <ThemeProvider>
      <div className="bg-base text-heading min-h-screen">
        <Navbar />
        <main>
          <section id="hero"><Hero /></section>
          <section id="about"><About /></section>
          <section id="skills"><Skills /></section>
          <section id="projects"><Projects /></section>
          <section id="experience"><Experience /></section>
          <section id="publications"><Publications /></section>
          <section id="education"><EducationPage /></section>
          <section id="contact"><ContactPage /></section>
        </main>
        <Footer />
        <ThemePicker />
        <BackToTop />
      </div>
    </ThemeProvider>
  );
}

export default App;
