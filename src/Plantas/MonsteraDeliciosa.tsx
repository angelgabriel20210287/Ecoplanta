// src/Plantas/MonsteraDeliciosa.tsx
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './MonsteraDeliciosa.css';

interface Task {
  id: string;
  day: string;
  task: string;
  completed: boolean;
  icon: string;
}

const MonsteraDeliciosa: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([
    { id: '1', day: 'Lunes', task: 'Regar la planta', completed: false, icon: '💧' },
    { id: '2', day: 'Martes', task: 'Revisar humedad del suelo', completed: false, icon: '🌡️' },
    { id: '3', day: 'Miércoles', task: 'Rotar la maceta', completed: false, icon: '🔄' },
    { id: '4', day: 'Jueves', task: 'Limpiar hojas con paño húmedo', completed: false, icon: '🧽' },
    { id: '5', day: 'Viernes', task: 'Aplicar fertilizante', completed: false, icon: '🌱' },
    { id: '6', day: 'Sábado', task: 'Verificar plagas', completed: false, icon: '🔍' },
    { id: '7', day: 'Domingo', task: 'Descanso - Solo observar', completed: false, icon: '👀' }
  ]);

  // Cargar tareas desde memoria al iniciar el componente
  useEffect(() => {
    const savedTasks = localStorage.getItem('monstera-tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    }
  }, []);

  // Guardar tareas en memoria cuando cambien
  useEffect(() => {
    localStorage.setItem('monstera-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const toggleTask = (taskId: string) => {
    setTasks(tasks.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const resetWeek = () => {
    setTasks(tasks.map(task => ({ ...task, completed: false })));
  };

  const completedTasks = tasks.filter(task => task.completed).length;
  const progress = Math.round((completedTasks / tasks.length) * 100);

  return (
    <div className="monstera-container">
      {/* Header */}
      <header className="header">
        <Link to="/" className="logo">
          EcoPlanta
        </Link>
        <nav className="nav">
          <Link to="/acerca-de">Acerca de</Link>
          <Link to="/catalogo">Catálogo</Link>
          <Link to="/ver-plantas">Ver plantas</Link>
        </nav>
      </header>

      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/">Inicio</Link> / <span>Monstera Deliciosa</span>
      </div>

      {/* Hero de la planta */}
      <section className="plant-hero">
        <div className="plant-info">
          <div className="plant-image-container">
            <img src="/src/assets/Mostera.jpg" alt="Monstera Deliciosa" className="plant-image" />
          </div>
          <div className="plant-details">
            <h1>Monstera Deliciosa</h1>
            <p className="plant-subtitle">Planta Tropical de Interior</p>
            <div className="plant-stats">
              <div className="stat">
                <span className="stat-icon">💧</span>
                <span>Riego: Moderado</span>
              </div>
              <div className="stat">
                <span className="stat-icon">☀️</span>
                <span>Luz: Indirecta</span>
              </div>
              <div className="stat">
                <span className="stat-icon">🌡️</span>
                <span>Temp: 18-24°C</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="content-wrapper">
        {/* Sección de tareas semanales */}
        <section className="weekly-tasks">
          <div className="tasks-header">
            <h2>Tareas de la Semana</h2>
            <div className="progress-container">
              <div className="progress-text">
                Progreso: {completedTasks}/{tasks.length} ({progress}%)
              </div>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="tasks-grid">
            {tasks.map(task => (
              <div 
                key={task.id} 
                className={`task-card ${task.completed ? 'completed' : ''}`}
                onClick={() => toggleTask(task.id)}
              >
                <div className="task-day">{task.day}</div>
                <div className="task-icon">{task.icon}</div>
                <div className="task-text">{task.task}</div>
                <div className="task-status">
                  {task.completed ? '✅' : '⭕'}
                </div>
              </div>
            ))}
          </div>

          <button className="reset-button" onClick={resetWeek}>
            Reiniciar Semana
          </button>
        </section>

        {/* Información sobre la planta */}
        <section className="plant-information">
          <h2>Sobre la Monstera Deliciosa</h2>
          
          <div className="info-sections">
            <div className="info-card">
              <h3>🌿 Historia y Origen</h3>
              <p>
                La Monstera Deliciosa, también conocida como "Planta del Queso Suizo", 
                es originaria de las selvas tropicales de América Central. Fue descubierta 
                en el siglo XVIII y se ha convertido en una de las plantas de interior más 
                populares debido a sus hojas únicas con agujeros naturales llamados fenestración.
              </p>
            </div>

            <div className="info-card">
              <h3>💡 Consejos de Cuidado</h3>
              <ul>
                <li><strong>Riego:</strong> Mantén el suelo húmedo pero no encharcado. Riega cuando la superficie esté seca.</li>
                <li><strong>Luz:</strong> Prefiere luz brillante e indirecta. Evita el sol directo que puede quemar las hojas.</li>
                <li><strong>Humedad:</strong> Le gusta la humedad alta. Rocía las hojas ocasionalmente.</li>
                <li><strong>Fertilización:</strong> Fertiliza mensualmente durante la primavera y verano.</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>⚠️ Problemas Comunes</h3>
              <ul>
                <li><strong>Hojas amarillas:</strong> Generalmente por exceso de riego.</li>
                <li><strong>Puntas marrones:</strong> Aire muy seco o agua con cloro.</li>
                <li><strong>Hojas sin agujeros:</strong> Falta de luz o planta joven.</li>
                <li><strong>Crecimiento lento:</strong> Necesita más luz o fertilizante.</li>
              </ul>
            </div>

            <div className="info-card">
              <h3>🔄 Propagación</h3>
              <p>
                La Monstera es fácil de propagar mediante esquejes con nodos aéreos. 
                Corta un tallo que tenga al menos un nodo y colócalo en agua hasta 
                que desarrolle raíces. Luego trasplanta a tierra.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default MonsteraDeliciosa;