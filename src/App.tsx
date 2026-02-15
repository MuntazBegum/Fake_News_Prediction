import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import AnalysisPage from './pages/AnalysisPage';
import ParticleBackground from './components/3d/ParticleBackground';
import AdminPanel from './pages/AdminPanel';

function AppContent() {
    const location = useLocation();
    const isDashboard = location.pathname.includes('/dashboard') || location.pathname.includes('/analyze');

    return (
        <div className="min-h-screen relative overflow-hidden bg-slate-950 text-white selection:bg-blue-500/30">
            <ParticleBackground />

            {!isDashboard && <Navbar />}

            <main className="relative z-10">
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/analyze" element={<AnalysisPage />} />
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/admin" element={<AdminPanel />} />
                </Routes>
            </main>
        </div>
    );
}

function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    );
}

export default App;
