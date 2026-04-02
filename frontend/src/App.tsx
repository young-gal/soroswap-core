import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { SwapInterface } from './components/SwapInterface';
import { DexList } from './components/DexList';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<SwapInterface />} />
            <Route path="/dexes" element={<DexList />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
