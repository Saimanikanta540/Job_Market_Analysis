import { Link, useLocation } from 'react-router-dom';
import { Brain, Menu, LogOut, User } from 'lucide-react';

export default function Navbar({ user, onLogout, onToggleSidebar }) {
    const location = useLocation();

    return (
        <nav className="sticky top-0 z-50 h-16 flex items-center justify-between px-6 bg-[#0f172a]/80 backdrop-blur-xl border-b border-white/5">
            <div className="flex items-center gap-4">
                <button
                    onClick={onToggleSidebar}
                    className="lg:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
                    id="sidebar-toggle"
                >
                    <Menu size={20} className="text-[#94a3b8]" />
                </button>
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6366f1] to-[#a855f7] flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
                        <Brain size={20} className="text-white" />
                    </div>
                    <span className="text-lg font-bold tracking-tight hidden sm:block">
                        <span className="gradient-text">JobMarket</span>
                        <span className="text-[#64748b] font-normal ml-1">AI</span>
                    </span>
                </Link>
            </div>

            <div className="hidden md:flex items-center gap-1">
                {[
                    { path: '/', label: 'Home' },
                    { path: '/dashboard', label: 'Dashboard' },
                    { path: '/predict', label: 'Predict' },
                    { path: '/insights', label: 'Insights' },
                ].map(({ path, label }) => (
                    <Link
                        key={path}
                        to={path}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${location.pathname === path
                                ? 'bg-[#6366f1]/15 text-[#818cf8]'
                                : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
                            }`}
                    >
                        {label}
                    </Link>
                ))}
            </div>

            <div className="flex items-center gap-3">
                {user ? (
                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#6366f1] to-[#a855f7] flex items-center justify-center">
                                <User size={14} className="text-white" />
                            </div>
                            <span className="text-sm text-[#94a3b8]">{user.name}</span>
                        </div>
                        <button
                            onClick={onLogout}
                            className="p-2 rounded-lg text-[#94a3b8] hover:text-red-400 hover:bg-red-500/10 transition-all"
                            id="logout-btn"
                        >
                            <LogOut size={18} />
                        </button>
                    </div>
                ) : (
                    <div className="flex items-center gap-2">
                        <Link
                            to="/login"
                            className="px-4 py-2 text-sm text-[#94a3b8] hover:text-white rounded-lg hover:bg-white/5 transition-all"
                        >
                            Sign In
                        </Link>
                        <Link
                            to="/register"
                            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-[#6366f1] to-[#a855f7] rounded-lg hover:opacity-90 transition-opacity shadow-lg shadow-indigo-500/20"
                        >
                            Get Started
                        </Link>
                    </div>
                )}
            </div>
        </nav>
    );
}
