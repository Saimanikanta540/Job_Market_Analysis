import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import Sidebar from './components/Sidebar.jsx';
import Home from './pages/Home.jsx';
import Dashboard from './pages/Dashboard.jsx';
import SalaryPrediction from './pages/SalaryPrediction.jsx';
import MarketInsights from './pages/MarketInsights.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';

function App() {
    const [user, setUser] = useState(null);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const stored = localStorage.getItem('user');
        if (stored) {
            try { setUser(JSON.parse(stored)); } catch { localStorage.removeItem('user'); }
        }
    }, []);

    const handleLogin = (userData) => {
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('token', userData.token);
    };

    const handleLogout = () => {
        setUser(null);
        localStorage.removeItem('user');
        localStorage.removeItem('token');
    };

    return (
        <Router>
            <div className="min-h-screen bg-[#0f172a]">
                <Navbar
                    user={user}
                    onLogout={handleLogout}
                    onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                />
                <div className="flex">
                    <Sidebar isOpen={sidebarOpen} user={user} onClose={() => setSidebarOpen(false)} />
                    <main className="flex-1 min-h-[calc(100vh-4rem)]">
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/dashboard" element={<Dashboard />} />
                            <Route
                                path="/predict"
                                element={user ? <SalaryPrediction /> : <Navigate to="/login" />}
                            />
                            <Route path="/insights" element={<MarketInsights />} />
                            <Route
                                path="/login"
                                element={user ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />}
                            />
                            <Route
                                path="/register"
                                element={user ? <Navigate to="/dashboard" /> : <Register onLogin={handleLogin} />}
                            />
                        </Routes>
                    </main>
                </div>
            </div>
        </Router>
    );
}

export default App;
