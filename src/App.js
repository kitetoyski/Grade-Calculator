import logo from './logo.svg';
import './App.css';
import Home from './pages/Home';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Navbar from './components/navbar';
import Neuro3Calculator from './pages/Neuro/Neuro';
import LegalMed from './pages/LegalMed/LegalMed';
import OB from './pages/OB/Ob';
import OphthalmologyCalculator from './pages/ophthalmology/Ophthalmology';
import OrthopedicsCalculator from './pages/Ortho/ortho';
import PediatricsCalculator from './pages/pedia/Pedia';
import PharmacologyCalculator from './pages/pharma/Pharma';
import PsychiatryCalculator from './pages/Psych/psych';
import SurgeryCalculator from './pages/Surgery/surgery';
import MotivationalBox from './pages/quote/quote';

function App() {
  return (
    <>
    <Router>
    <header>
            <Navbar />

    </header>
    <main>

      <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/neuro" element={<Neuro3Calculator />} />
      <Route path="/legal-medicine" element={<LegalMed />} />
      <Route path="/ob" element={<OB />} />
      <Route path="/ophthalmology" element={<OphthalmologyCalculator />} />
      <Route path="/ortho" element={<OrthopedicsCalculator />} />
      <Route path="/pedia" element={<PediatricsCalculator />} />
      <Route path="/pharmacology" element={<PharmacologyCalculator />} />
      <Route path="/psychiatry" element={<PsychiatryCalculator />} />
      <Route path="/surgery" element={<SurgeryCalculator />} />
      <Route path="/quote" element={<MotivationalBox />} />


      </Routes>
      </main>

    </Router>
    </>
  );
}

export default App;
