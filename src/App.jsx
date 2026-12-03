
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Footer } from "./assets/components/Footer";
import { Header } from "./assets/components/Header";
import { Navbar } from "./assets/components/Navbar";


import Home from "./page/Home.jsx";
import Etudiants from "./page/Etudaints.jsx";
import DetailEtudiant from "./page/DetailEtudiant.jsx";
import Contact from "./page/Contact.jsx";
import NotFound from "./page/NotFound.jsx";

import { StudentProvider } from "./context/StudentProvider.jsx";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <Header />
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/etudiants" element={<Etudiants />} />
          <Route path="/etudiants/:id" element={<DetailEtudiant />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;
