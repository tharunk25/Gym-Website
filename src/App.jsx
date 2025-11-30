import React, { useEffect } from "react";
import "./App.css";
import Navbar from "./Components/Navbar-Page/Navbar";
import Hero from "./Components/Hero-page/Hero";
import Programs from "./Components/Programs-Page/Programs";
import Trainers from "./Components/Trainers-Page/Trainers";
import Contact from "./Components/Contact-Page/Contact";
import Footer from "./Components/Footer-Page/Footer";

function App() {
  useEffect(() => {
    const revealElements = document.querySelectorAll(".reveal");
    const handleScroll = () => {
      revealElements.forEach((el) => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) el.classList.add("active");
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <Programs />
      <Trainers />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
