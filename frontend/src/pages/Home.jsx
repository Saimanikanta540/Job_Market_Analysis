import { Link } from 'react-router-dom';
import {
    Brain, Cpu, BarChart3, Layers, TrendingUp, Database, Cloud,
    Sparkles, ArrowRight, Code2, Network, GitBranch
} from 'lucide-react';

const methodCards = [
    { icon: Layers, title: 'Classification', desc: 'Categorizing job roles using supervised ML algorithms for precise role matching' },
    { icon: Network, title: 'Clustering', desc: 'K-Means and hierarchical clustering to discover hidden job market segments' },
    { icon: TrendingUp, title: 'Regression', desc: 'Gradient boosting & ensemble models for accurate salary predictions' },
    { icon: Brain, title: 'NLP', desc: 'Transformer-based skill extraction and semantic analysis of job descriptions' },
];

const features = [
    { icon: BarChart3, title: 'Real-Time Analytics', desc: 'Interactive dashboards with live market data visualization' },
    { icon: Cpu, title: 'AI Salary Prediction', desc: 'ML-powered salary estimation based on skills & experience' },
    { icon: Sparkles, title: 'Skill Extraction', desc: 'NLP-driven automatic skill identification from job descriptions' },
    { icon: Database, title: 'Market Intelligence', desc: 'Deep insights into hiring trends and emerging technologies' },
];

const techStack = [
    { name: 'React', cat: 'Frontend' },
    { name: 'Spring Boot', cat: 'Backend' },
    { name: 'TensorFlow', cat: 'ML' },
    { name: 'MySQL', cat: 'Database' },
    { name: 'Docker', cat: 'DevOps' },
    { name: 'AWS', cat: 'Cloud' },
];

export default function Home() {
    return (
        <div className="min-h-screen">
            {/* Hero */}
            <section className="relative overflow-hidden px-6 py-24 lg:py-32">
                {/* Background effects */}
                <div className="absolute inset-0 gradient-bg" />
                <div className="absolute top-20 left-1/4 w-96 h-96 bg-[#6366f1]/10 rounded-full blur-[128px]" />
                <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-[#a855f7]/10 rounded-full blur-[128px]" />

                <div className="relative max-w-5xl mx-auto text-center fade-in">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
                        <div className="w-2 h-2 rounded-full bg-[#22c55e] pulse-dot" />
                        <span className="text-sm text-[#94a3b8]">ML Models Active • Processing Live Data</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-tight mb-6">
                        <span className="gradient-text">AI-Powered</span>
                        <br />
                        <span className="text-white">Job Market Analysis</span>
                    </h1>

                    <p className="text-lg sm:text-xl text-[#94a3b8] max-w-2xl mx-auto mb-10 leading-relaxed">
                        Machine Learning • NLP • Cloud Intelligence
                        <br className="hidden sm:block" />
                        <span className="text-[#64748b]">
                            Predictive analytics for the modern job market — powered by cutting-edge AI
                        </span>
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            to="/dashboard"
                            className="btn-primary inline-flex items-center gap-2 justify-center"
                        >
                            Explore Dashboard
                            <ArrowRight size={18} />
                        </Link>
                        <Link
                            to="/predict"
                            className="px-8 py-3 rounded-xl font-semibold border border-[#6366f1]/30 text-[#818cf8] hover:bg-[#6366f1]/10 transition-all inline-flex items-center gap-2 justify-center"
                        >
                            <TrendingUp size={18} />
                            Predict Salary
                        </Link>
                    </div>
                </div>
            </section>

            {/* About */}
            <section className="px-6 py-20 max-w-6xl mx-auto">
                <div className="text-center mb-16 slide-up">
                    <h2 className="text-3xl font-bold text-white mb-4">About the Project</h2>
                    <p className="text-[#94a3b8] max-w-2xl mx-auto leading-relaxed">
                        A comprehensive job market analysis platform that leverages machine learning, natural language processing,
                        and cloud computing to provide actionable insights into hiring trends, salary benchmarks, and in-demand skills.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        { icon: Brain, title: '15+ ML Models', desc: 'Trained on millions of job listings for accurate predictions' },
                        { icon: Database, title: '10K+ Jobs Analyzed', desc: 'Continuously growing dataset from major job platforms' },
                        { icon: Cloud, title: 'Cloud Native', desc: 'Deployed on AWS EC2 with auto-scaling and high availability' },
                    ].map((item, i) => (
                        <div key={i} className="glass-card p-8 text-center group hover:scale-[1.02] transition-transform">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6366f1]/20 to-[#a855f7]/20 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                <item.icon size={28} className="text-[#818cf8]" />
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                            <p className="text-sm text-[#94a3b8]">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Methodology */}
            <section className="px-6 py-20 bg-[#0f172a]/50">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-white mb-4">Methodology</h2>
                        <p className="text-[#94a3b8]">Advanced ML techniques driving intelligent analysis</p>
                    </div>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {methodCards.map((card, i) => (
                            <div
                                key={i}
                                className="glass-card p-6 group hover:border-[#6366f1]/40 transition-all hover:-translate-y-1"
                            >
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6366f1]/20 to-[#a855f7]/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                    <card.icon size={24} className="text-[#818cf8]" />
                                </div>
                                <h3 className="text-white font-semibold mb-2">{card.title}</h3>
                                <p className="text-sm text-[#94a3b8] leading-relaxed">{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features */}
            <section className="px-6 py-20 max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-white mb-4">Platform Features</h2>
                    <p className="text-[#94a3b8]">Everything you need to navigate the job market intelligently</p>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                    {features.map((f, i) => (
                        <div key={i} className="glass-card p-6 flex gap-4 items-start group hover:-translate-y-1 transition-transform">
                            <div className="w-11 h-11 shrink-0 rounded-xl bg-[#6366f1]/10 flex items-center justify-center group-hover:bg-[#6366f1]/20 transition-colors">
                                <f.icon size={22} className="text-[#818cf8]" />
                            </div>
                            <div>
                                <h3 className="text-white font-semibold mb-1">{f.title}</h3>
                                <p className="text-sm text-[#94a3b8]">{f.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Tech Stack */}
            <section className="px-6 py-20 bg-[#0f172a]/50">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl font-bold text-white mb-4">Technologies Used</h2>
                    <p className="text-[#94a3b8] mb-10">Built with modern, production-grade technologies</p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {techStack.map((t, i) => (
                            <div
                                key={i}
                                className="glass-card px-6 py-3 flex items-center gap-3 hover:border-[#6366f1]/40 transition-all"
                            >
                                <Code2 size={16} className="text-[#6366f1]" />
                                <div className="text-left">
                                    <p className="text-white font-medium text-sm">{t.name}</p>
                                    <p className="text-[#64748b] text-xs">{t.cat}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="px-6 py-8 border-t border-white/5">
                <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                        <Brain size={18} className="text-[#6366f1]" />
                        <span className="text-sm text-[#64748b]">JobMarket AI © 2026</span>
                    </div>
                    <p className="text-xs text-[#475569]">
                        Powered by Machine Learning & Cloud Intelligence
                    </p>
                </div>
            </footer>
        </div>
    );
}
