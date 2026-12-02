import { Routes, Route } from "react-router-dom";

import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";

import HomePage from "./pages/HomePage";
import OurMission from "./pages/OurMission";
import OurFarms from "./pages/OurFarms";

const App = () => {
  return (
    <div id="top" className="app">
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/our-mission" element={<OurMission />} />
          <Route path="/our-farms" element={<OurFarms />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
};

export default App;
