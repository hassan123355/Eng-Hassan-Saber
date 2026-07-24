import { useEffect, useState } from "react";
import Loader from "./components/Loader/Loader";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";
import Skills from "./components/Skills/Skills";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Statistics from "./components/Statistics/Statistics";
import AOS from "aos";
import "aos/dist/aos.css";
import Certificates from "./components/Certificates/Certificates";
function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
   
    AOS.init({
      duration: 1000,
      once: true,
      easing: "ease-in-out",
    });

   
    const timer = setTimeout(() => {
      setLoading(false);
    }, 3500);

    return () => clearTimeout(timer);
  }, []);


  if (loading) {
    return <Loader />;
  }

  
  return (
    <>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Statistics/>
      <Certificates/>
      <Contact />
      <Footer />
    </>
  );
}

export default App;