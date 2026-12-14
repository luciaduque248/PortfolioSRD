import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Portfolio from './components/Portfolio';
const VeridiaCaseStudy = lazy(() => import('./components/VeridiaCaseStudy'));
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/proyectos/veridia" element={<Suspense fallback={<main className="min-h-screen bg-black" aria-label="Cargando caso de estudio" />}><VeridiaCaseStudy /></Suspense>} />
          <Route path="*" element={<Portfolio />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
