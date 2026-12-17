import React from "react";
import Navbar from "./sections/navbar/Navbar";
import Header from "./sections/header/Header";
import About from "./sections/about/About";
import Services from "./sections/services/Services";
import Contact from "./sections/contacts/Contact";
import Testimonials from "./sections/testimonials/Testimonials";
import Portfolio from "./sections/projects/Portfolio";
import Process from "./sections/process/Process";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import ChatAssistant from "./components/ChatAssistant";

const App = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, easing: "ease-out-cubic", offset: 45,
      once: false, mirror: false });
    AOS.refresh();
  }, []);


  return (
    <main>
      <Navbar />
      <Header />
      <About />
      <Testimonials />
      <Services />
      <Process />
      <Portfolio />
      <Contact />
      <ChatAssistant />
    </main>
  );
};

export default App;
