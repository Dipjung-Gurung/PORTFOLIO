import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { MobileMenu } from "./components/MobileMenu";
import { Home } from "./components/sections/Home";
import "./App.css";
import "./index.css";
import { About } from "./components/sections/About";
import { Projects } from "./components/sections/Projects";
import { Contact } from "./components/sections/Contact";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
        <Navbar menuOpen={menuOpen} setmenuOpen={setMenuOpen} />
        <MobileMenu menuOpen={menuOpen} setmenuOpen={setMenuOpen} />
        <Home/>
        <About/>
        <Projects/>
        <Contact/>
    </>
  );
}

export default App;
