import { useState, useEffect } from "react";
import "./App.css";
import Header from "./Components/Header";
import Hero from "./Components/Main";
import Services from "./Components/Services";
import About from "./Components/About";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import CoreServices from "./Components/CoreServices";

export default function App() {
  // Dark mode is the default
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("theme") as "dark" | "light") ?? "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // const toggleTheme = () =>
  //   setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  return (
    <div className="app-wrapper">
      <Header />
      <main>
        <Hero />
        <Services />
        <CoreServices />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}