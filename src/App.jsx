import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { DetectionProvider } from './context/DetectionContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Detect from './pages/Detect';
import Dashboard from './pages/Dashboard';
import Alerts from './pages/Alerts';
import Analytics from './pages/Analytics';
import './index.css';

export default function App() {
  return (
    <BrowserRouter>
      <DetectionProvider>
        <Navbar />
        <Routes>
          <Route path="/"          element={<Home />} />
          <Route path="/detect"    element={<Detect />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/alerts"    element={<Alerts />} />
          <Route path="/analytics" element={<Analytics />} />
        </Routes>
      </DetectionProvider>
    </BrowserRouter>
  );
}
