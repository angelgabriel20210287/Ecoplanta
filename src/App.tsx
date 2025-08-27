// src/App.tsx
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

// Importar componentes principales
import Home from './Componentes/Home';

// Importar componentes de navegación
import AcercaDe from './Componentes/Acercade';
import Catalogo from './Componentes/Catalogo';
import VerPlantas from './Componentes/Verplantas';
import IniciarSesion from './Componentes/Iniciarsecion';

// Importar componentes de plantas
import MonsteraDeliciosa from './Plantas/MonsteraDeliciosa';
import AloeVera from './Plantas/AloeVera';
import OrquideaPhalaenopsis from './Plantas/OrquídeaPhalaenopsis';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Ruta principal */}
          <Route path="/" element={<Home />} />
          
          {/* Rutas de navegación */}
          <Route path="/acerca-de" element={<AcercaDe />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/ver-plantas" element={<VerPlantas />} />
          <Route path="/iniciar-sesion" element={<IniciarSesion />} />
          
          {/* Rutas de plantas */}
          <Route path="/planta/monstera-deliciosa" element={<MonsteraDeliciosa />} />
          <Route path="/planta/aloe-vera" element={<AloeVera />} />
          <Route path="/planta/orquidea-phalaenopsis" element={<OrquideaPhalaenopsis />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

