import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, LineChart, Lightbulb, Home, X } from 'lucide-react';

const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/predict', icon: TrendingUp, label: 'Salary Prediction' },
    { path: '/insights', icon: Lightbulb, label: 'Market Insights' },
];

export default function Sidebar({ isOpen, user, onClose }) {
    const location = useLocation();

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside
                className={`fixed lg:sticky top-16 left-0 z-50 lg:z-0 h-[calc(100vh-4rem)] w-64 bg-[#0f172a]/95 backdrop-blur-xl border-r border-white/5 transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
                    } lg:block hidden lg:!block`}
            >
                <div className="flex flex-col h-full p-4">
                    <div className="flex items-center justify-between mb-6 lg:hidden">
                        <span className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider">
                            Navigation
                        </span>
                        <button
                            onClick={onClose}
                            className="p-1.5 rounded-lg hover:bg-white/5 text-[#94a3b8]"
                        >
                            <X size={18} />
                        </button>
                    </div>

                    <nav className="flex-1 space-y-1">
                        {navItems.map(({ path, icon: Icon, label }) => {
                            const active = location.pathname === path;
                            return (
                                <Link
                                    key={path}
                                    to={path}
                                    onClick={onClose}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group ${active
                                            ? 'bg-gradient-to-r from-[#6366f1]/20 to-[#a855f7]/10 text-white border border-[#6366f1]/20'
                                            : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    <Icon
                                        size={18}
                                        className={active ? 'text-[#818cf8]' : 'text-[#64748b] group-hover:text-[#818cf8] transition-colors'}
                                    />
                                    {label}
                                    {active && (
                                        <div className="ml-auto w-1.5 h-1.5 rounded-full bg-[#6366f1] pulse-dot" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>

                    {/* Bottom info */}
                    <div className="mt-auto pt-4 border-t border-white/5">
                        <div className="glass-card p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <div className="w-2 h-2 rounded-full bg-[#22c55e] pulse-dot" />
                                <span className="text-xs text-[#94a3b8]">ML Service</span>
                            </div>
                            <p className="text-xs text-[#64748b]">
                                AI models active and processing job market data in real-time.
                            </p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Mobile sidebar */}
            <aside
                className={`fixed top-16 left-0 z-50 h-[calc(100vh-4rem)] w-64 bg-[#0f172a]/95 backdrop-blur-xl border-r border-white/5 transition-transform duration-300 lg:hidden ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                <div className="flex flex-col h-full p-4">
                    <div className="flex items-center justify-between mb-6">
                        <span className="text-sm font-semibold text-[#94a3b8] uppercase tracking-wider">
                            Navigation
                        </span>
                        <button
                            onClick={onClose}
                            className="p-1.5 rounded-lg hover:bg-white/5 text-[#94a3b8]"
                        >
                            <X size={18} />
                        </button>
                    </div>
                    <nav className="flex-1 space-y-1">
                        {navItems.map(({ path, icon: Icon, label }) => {
                            const active = location.pathname === path;
                            return (
                                <Link
                                    key={path}
                                    to={path}
                                    onClick={onClose}
                                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group ${active
                                            ? 'bg-gradient-to-r from-[#6366f1]/20 to-[#a855f7]/10 text-white border border-[#6366f1]/20'
                                            : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    <Icon
                                        size={18}
                                        className={active ? 'text-[#818cf8]' : 'text-[#64748b] group-hover:text-[#818cf8] transition-colors'}
                                    />
                                    {label}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </aside>
        </>
    );
}
