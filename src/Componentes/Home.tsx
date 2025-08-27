// src/components/Home.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  return (
    <div className="home-container">
      {/* Encabezado */}
      <header className="header">
        <Link to="/" className="logo" style={{ textDecoration: 'none', color: '#22c55e' }}>
          EcoPlanta
        </Link>
        <input type="text" placeholder="Search" className="search" />
        <nav className="nav">
          <Link to="/acerca-de">Acerca de</Link>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/ver-plantas">Ver plantas</Link>
        </nav>
        <Link to="/iniciar-sesion">
          <button className="login-button">Iniciar sesión</button>
        </Link>
      </header>

      {/* Hero */}
      <section className="hero">
        <h1>CUIDA TUS PLANTAS</h1>
        <p>
          "Tus plantas también sienten... dales el cuidado que merecen. 🌱 Con EcoPlanta,
          sabrás exactamente cuándo regarlas, darles sol o nutrirlas.
          ¡Conviértete en el mejor aliado de tu jardín!"
        </p>
        <img src="/src/assets/Logo.jpg" alt="Planta" className="hero-image" />
      </section>

      {/* Sección de tarjetas */}
      <section className="cards-section">
        <h2>EMPIEZA A CUIDAR TUS PLANTAS</h2>
        <div className="cards">
          <div className="card">
            <img src="/src/assets/Mostera.jpg" alt="Monstera Deliciosa" />
            <h3>Monstera Deliciosa</h3>
            <p>
              Planta tropical muy popular en interiores por sus hojas únicas y elegantes.
              Necesita luz indirecta y riego moderado. Ideal para dar un toque natural
              a tu hogar.
            </p>
            <Link to="/planta/monstera-deliciosa">
              <button>Ver</button>
            </Link>
          </div>
          <div className="card">
            <img src="/src/assets/Aloevera.jpg" alt="Aloe Vera" />
            <h3>Aloe Vera</h3>
            <p>
              Conocida por sus propiedades medicinales, esta planta suculenta es
              resistente y fácil de cuidar. Prefiere luz brillante y poco riego.
              Perfecta para principiantes.
            </p>
            <Link to="/planta/aloe-vera">
              <button>Ver</button>
            </Link>
          </div>
          <div className="card">
            <img src="/src/assets/Orquidea.jpg" alt="Orquídea Phalaenopsis" />
            <h3>Orquídea Phalaenopsis</h3>
            <p>
              Elegante y colorida, esta orquídea es ideal para interiores.
              Necesita humedad, buena iluminación sin sol directo y un
              riego preciso. Su floración puede durar meses.
            </p>
            <Link to="/planta/orquidea-phalaenopsis">
              <button>Ver</button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;