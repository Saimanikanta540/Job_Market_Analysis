import { Sparkles, Target, Rocket, Brain, GitBranch, Layers, TrendingUp, Lightbulb } from 'lucide-react';

const extractedSkills = [
    { skill: 'Python', demand: 'Very High', growth: '+23%' },
    { skill: 'Machine Learning', demand: 'Very High', growth: '+31%' },
    { skill: 'React', demand: 'High', growth: '+18%' },
    { skill: 'Docker', demand: 'High', growth: '+25%' },
    { skill: 'Kubernetes', demand: 'High', growth: '+28%' },
    { skill: 'SQL', demand: 'High', growth: '+12%' },
    { skill: 'AWS', demand: 'Very High', growth: '+20%' },
    { skill: 'TypeScript', demand: 'High', growth: '+35%' },
];

const clusters = [
    { name: 'Data & AI', roles: ['Data Scientist', 'ML Engineer', 'AI Researcher', 'Data Engineer'], color: '#6366f1', count: 340 },
    { name: 'Web Development', roles: ['Frontend Dev', 'Backend Dev', 'Full Stack Dev', 'UI/UX Engineer'], color: '#22c55e', count: 420 },
    { name: 'Cloud & DevOps', roles: ['Cloud Architect', 'DevOps Engineer', 'SRE', 'Platform Engineer'], color: '#f59e0b', count: 210 },
    { name: 'Security', roles: ['Security Analyst', 'Pen Tester', 'Security Engineer', 'CISO'], color: '#ef4444', count: 130 },
];

const emergingRoles = [
    { title: 'Prompt Engineer', growth: '+280%', desc: 'Designing and optimizing prompts for LLMs' },
    { title: 'MLOps Engineer', growth: '+150%', desc: 'Building ML deployment pipelines at scale' },
    { title: 'AI Ethics Specialist', growth: '+120%', desc: 'Ensuring responsible AI development' },
    { title: 'LLM Fine-Tuning Engineer', growth: '+200%', desc: 'Customizing foundation models for production' },
    { title: 'Data Mesh Architect', growth: '+95%', desc: 'Designing decentralized data architectures' },
    { title: 'Quantum Computing Dev', growth: '+80%', desc: 'Developing quantum algorithms and applications' },
];

const futureSkills = [
    { skill: 'Generative AI', timeline: '2024-2026', importance: 'Critical' },
    { skill: 'LLM Fine-Tuning', timeline: '2024-2026', importance: 'Critical' },
    { skill: 'Edge AI', timeline: '2025-2027', importance: 'High' },
    { skill: 'Quantum ML', timeline: '2026-2028', importance: 'Medium' },
    { skill: 'AutoML', timeline: '2024-2025', importance: 'High' },
    { skill: 'Federated Learning', timeline: '2025-2027', importance: 'High' },
];

export default function MarketInsights() {
    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8 fade-in">
                <h1 className="text-2xl font-bold text-white mb-1">Market Insights</h1>
                <p className="text-[#64748b]">AI-driven intelligence on job market trends and skill demand</p>
            </div>

            {/* Skills Preview */}
            <section className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                    <Sparkles size={20} className="text-[#818cf8]" />
                    <h2 className="text-lg font-semibold text-white">Extracted Skill Demand</h2>
                </div>
                <div className="glass-card overflow-hidden fade-in">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/5">
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Skill</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Demand Level</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">YoY Growth</th>
                                </tr>
                            </thead>
                            <tbody>
                                {extractedSkills.map((s, i) => (
                                    <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                                        <td className="px-6 py-4">
                                            <span className="text-white font-medium text-sm">{s.skill}</span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${s.demand === 'Very High'
                                                    ? 'bg-[#6366f1]/15 text-[#818cf8]'
                                                    : 'bg-[#22c55e]/15 text-[#22c55e]'
                                                }`}>
                                                {s.demand}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-[#22c55e] font-semibold text-sm">{s.growth}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Job Clusters */}
            <section className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                    <Layers size={20} className="text-[#818cf8]" />
                    <h2 className="text-lg font-semibold text-white">Clustered Job Categories</h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {clusters.map((c, i) => (
                        <div key={i} className="glass-card p-6 hover:-translate-y-1 transition-transform fade-in" style={{ animationDelay: `${i * 100}ms` }}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                                <h3 className="text-white font-semibold">{c.name}</h3>
                            </div>
                            <p className="text-2xl font-bold text-white mb-3">{c.count}</p>
                            <p className="text-xs text-[#64748b] mb-3">active positions</p>
                            <div className="flex flex-wrap gap-1.5">
                                {c.roles.map((r, j) => (
                                    <span key={j} className="px-2 py-1 rounded text-xs bg-white/5 text-[#94a3b8]">{r}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Emerging Roles */}
            <section className="mb-8">
                <div className="flex items-center gap-3 mb-4">
                    <Rocket size={20} className="text-[#818cf8]" />
                    <h2 className="text-lg font-semibold text-white">Emerging Roles</h2>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {emergingRoles.map((role, i) => (
                        <div key={i} className="glass-card p-6 group hover:border-[#6366f1]/40 transition-all fade-in" style={{ animationDelay: `${i * 80}ms` }}>
                            <div className="flex items-start justify-between mb-3">
                                <h3 className="text-white font-semibold">{role.title}</h3>
                                <span className="text-xs font-bold text-[#22c55e] bg-[#22c55e]/10 px-2 py-1 rounded-full">{role.growth}</span>
                            </div>
                            <p className="text-sm text-[#94a3b8]">{role.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Future Skills */}
            <section>
                <div className="flex items-center gap-3 mb-4">
                    <Lightbulb size={20} className="text-[#818cf8]" />
                    <h2 className="text-lg font-semibold text-white">Future Skill Forecast</h2>
                </div>
                <div className="glass-card overflow-hidden fade-in">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-white/5">
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Skill</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Timeline</th>
                                    <th className="text-left px-6 py-4 text-xs font-semibold text-[#94a3b8] uppercase tracking-wider">Importance</th>
                                </tr>
                            </thead>
                            <tbody>
                                {futureSkills.map((s, i) => (
                                    <tr key={i} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                                        <td className="px-6 py-4 text-white font-medium text-sm">{s.skill}</td>
                                        <td className="px-6 py-4 text-[#94a3b8] text-sm">{s.timeline}</td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${s.importance === 'Critical' ? 'bg-[#ef4444]/15 text-[#ef4444]' :
                                                    s.importance === 'High' ? 'bg-[#f59e0b]/15 text-[#f59e0b]' :
                                                        'bg-[#3b82f6]/15 text-[#3b82f6]'
                                                }`}>
                                                {s.importance}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>
        </div>
    );
}
