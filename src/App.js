import { Routes, Route, NavLink } from 'react-router-dom';
import './App.css';

import Accueil from './pages/Accueil';
import Apropos from './pages/Apropos';
import Contact from './pages/Contact';
import EtatConnexion from './components/EtatConnexion';

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1 className="main-title">Mon univers React</h1>
        <p className="subtitle">Navigation, rendu conditionnel et intégration des ressources</p>
      </header>

      <nav className="navbar">
        <NavLink to="/" className="nav-link">
          Accueil
        </NavLink>
        <NavLink to="/apropos" className="nav-link">
          À propos
        </NavLink>
        <NavLink to="/contact" className="nav-link">
          Contact
        </NavLink>
      </nav>

      <section className="status-section">
        <EtatConnexion />
      </section>

      <main className="content">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/apropos" element={<Apropos />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;