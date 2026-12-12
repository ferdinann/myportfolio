import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Experience from "./Pages/Experience";
import AnimatedBackground from "./components/Background";
import Navbar from "./components/Navbar";
import Portofolio from "./Pages/Portofolio";
import ContactPage from "./Pages/Contact";
import Services from "./Pages/Services";
import NotFound from "./Pages/NotFound";

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#F4F0E8] text-[#1F1B18]">
      <Navbar />
      <AnimatedBackground />
      <main>
        <Home />
        <About />
        <Experience />
        <Portofolio />
        <Services />
        <ContactPage />
      </main>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/project/:id" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;