import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Certifications from "./components/Certifications";
import Achievements from "./components/Achievements";
import Footer from "./components/Footer";

function App() {
  const [activeSection, setActiveSection] = useState("home");

  const renderActiveSection = () => {
    switch (activeSection) {
      case "home":
        return <Home />;
      case "about":
        return <About />;
      case "projects":
        return <Projects />;
      case "certifications":
        return <Certifications />;
      case "achievements":
        return <Achievements />;
      default:
        return <Home />;
    }
  };

  return (
    <>
      <Navbar setActiveSection={setActiveSection} activeSection={activeSection} />
      {renderActiveSection()}
      <Footer />
    </>
  );
}

export default App;
