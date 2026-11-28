body {
  background-color: #0b0d13;
  color: #f1f5f9;
  font-family: 'Inter', sans-serif;
  background-image:
    radial-gradient(circle at 15% 0%, rgba(225, 29, 72, 0.08) 0%, transparent 40%),
    radial-gradient(circle at 85% 10%, rgba(6, 182, 212, 0.07) 0%, transparent 40%);
  min-height: 100vh;
}

.tabular-telemetry {
  font-family: 'JetBrains Mono', monospace;
  font-variant-numeric: tabular-nums;
}

/* Fila superior en 3 columnas: Guía Rápida a la izquierda, Mapa al centro, KPIs a la derecha */
.goliath-top-grid {
  display: grid;
  grid-template-columns: minmax(270px, 1.1fr) minmax(270px, 1.2fr) minmax(240px, 0.95fr);
  gap: 20px;
  align-items: stretch;
  width: 100%;
}

/* Columna izquierda con la Guía Rápida del Reto */
.goliath-public-info {
  background: rgba(16, 20, 29, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 18px 20px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
}

.goliath-public-header {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.goliath-public-title {
  font-size: 0.76rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #f43f5e;
}

.goliath-public-list {
  margin: 0;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 0.84rem;
  color: #cbd5e1;
  line-height: 1.5;
}

.goliath-public-list strong {
  color: #f8fafc;
}

.goliath-public-note {
  margin: 0;
  padding-top: 10px;
  border-top: 1px solid rgba(255, 255, 255, 0.08);
  font-size: 0.78rem;
  color: #94a3b8;
  line-height: 1.45;
}

/* Tarjeta central que integra el mapa completo arriba y la descripción debajo */
.circuit-map-card {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 14px;
  background: rgba(16, 20, 29, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
}

.circuit-map-card img {
  display: block;
  width: 100%;
  height: auto;
  max-height: 310px;
  object-fit: contain;
  background-color: #07090d;
  border-radius: 12px;
  border: 1px solid rgba(225, 29, 72, 0.35);
}

.circuit-map-info h3 {
  margin: 0 0 6px 0;
  font-size: 1.02rem;
  font-weight: 700;
  color: #f8fafc;
}

.circuit-map-info p {
  margin: 0;
  font-size: 0.84rem;
  color: #94a3b8;
  line-height: 1.48;
}

/* Columna derecha con los 3 KPIs apilados */
.goliath-kpis-grid {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;
}

.goliath-kpis-grid > * {
  flex: 1 1 auto;
}

/* Scroll interno en la tabla para listas largas */
.table-scroll-wrapper {
  max-height: 520px;
  overflow-y: auto;
  overflow-x: auto;
  border-radius: 12px;
  position: relative;
}

/* Cabecera fija al hacer scroll dentro de la tabla */
.table-scroll-wrapper thead th {
  position: sticky;
  top: 0;
  z-index: 10;
  background-color: #111520;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.45);
}

body.obs-mode .table-scroll-wrapper {
  max-height: 360px;
}

body.obs-mode .goliath-top-grid {
  display: none;
}

body.obs-mode {
  background-color: transparent !important;
  background-image: none !important;
  padding: 0.75rem !important;
}

body.obs-mode .hide-in-obs {
  display: none !important;
}

body.obs-mode #obs-exit-bar {
  display: flex !important;
}

body.obs-mode #leaderboard-container {
  background-color: rgba(11, 13, 19, 0.88);
  backdrop-filter: blur(12px);
  border-color: rgba(255, 255, 255, 0.14);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.75);
}

::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

::-webkit-scrollbar-track {
  background: #0b0d13;
}

::-webkit-scrollbar-thumb {
  background: #1f2636;
  border-radius: 9999px;
}

::-webkit-scrollbar-thumb:hover {
  background: #e11d48;
}

@media (max-width: 1050px) {
  .goliath-top-grid {
    grid-template-columns: 1fr 1fr;
  }

  .goliath-kpis-grid {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 720px) {
  .goliath-top-grid {
    grid-template-columns: 1fr;
  }

  .goliath-kpis-grid {
    grid-column: auto;
    display: flex;
    flex-direction: column;
  }

  .circuit-map-card img {
    max-height: 260px;
  }
}
