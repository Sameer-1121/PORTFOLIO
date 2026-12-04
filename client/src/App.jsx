import { useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import Crosshair from "./components/Crosshair.jsx";
import Loader from "./components/Loader.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Agent from "./components/Agent.jsx";
import Missions from "./components/Missions.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import NotFound from "./components/NotFound.jsx";

export default function App() {
  const [loading, setLoading] = useState(true);
  const path = window.location.pathname.replace(/\/+$/, "");
  const isHome = path === "" || path === "/index.html";

  return (
    <>
      <Crosshair />
      <Analytics />
      {!isHome ? (
        <NotFound />
      ) : (
        <>
          {loading && <Loader onDone={() => setLoading(false)} />}
          <Navbar />
          <main>
            <Hero />
            <Agent />
            <Missions />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}