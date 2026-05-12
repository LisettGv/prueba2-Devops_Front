import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={
          <div style={{ padding: '20px', textAlign: 'center' }}>
            <h1>🚀 Sistema en Funcionamiento</h1>
            <p>El archivo de rutas fue regenerado para permitir el despliegue.</p>
          </div>
        } />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;