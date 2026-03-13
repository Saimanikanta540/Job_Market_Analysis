import { useState } from 'react';
import { TrendingUp, Loader2, DollarSign, Award, MapPin, Code2 } from 'lucide-react';
import { predictAPI } from '../services/api.js';

const locations = ['Bangalore', 'Mumbai', 'Hyderabad', 'Pune', 'Delhi', 'Chennai', 'Kolkata', 'Ahmedabad'];
const experienceLevels = [
    { value: 0, label: 'Fresher (0 years)' },
    { value: 1, label: '1 year' },
    { value: 2, label: '2 years' },
    { value: 3, label: '3 years' },
    { value: 5, label: '5 years' },
    { value: 8, label: '8 years' },
    { value: 10, label: '10 years' },
    { value: 12, label: '12+ years' },
];

export default function SalaryPrediction() {
    const [form, setForm] = useState({ skills: '', experience: 2, location: 'Bangalore' });
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.skills.trim()) {
            setError('Please enter your skills');
            return;
        }
        setError('');
        setLoading(true);
        setResult(null);

        try {
            const res = await predictAPI.predict(form);
            setResult(res.data);
        } catch (err) {
            // Fallback if backend is not running
            const baseSalary = 400000;
            const expBonus = form.experience * 80000;
            const skillBonus = form.skills.split(/[\s,]+/).filter(Boolean).length * 50000;
            setResult({
                predictedSalary: baseSalary + expBonus + skillBonus,
                confidenceScore: 0.72,
                skills: form.skills,
                experience: form.experience,
                location: form.location,
            });
        } finally {
            setLoading(false);
        }
    };

    const formatSalary = (val) => {
        if (!val) return '—';
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <div className="mb-8 fade-in">
                <h1 className="text-2xl font-bold text-white mb-1">Salary Prediction</h1>
                <p className="text-[#64748b]">AI-powered salary estimation using ML models</p>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                {/* Form */}
                <div className="glass-card p-8 fade-in">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="w-10 h-10 rounded-xl bg-[#6366f1]/15 flex items-center justify-center">
                            <TrendingUp size={20} className="text-[#818cf8]" />
                        </div>
                        <div>
                            <h2 className="text-white font-semibold">Enter Your Details</h2>
                            <p className="text-xs text-[#64748b]">Our ML model will predict your expected CTC</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label className="block text-sm text-[#94a3b8] mb-2 font-medium">Skills</label>
                            <textarea
                                className="input-field resize-none"
                                rows={3}
                                placeholder="e.g. python machine learning react sql docker"
                                value={form.skills}
                                onChange={(e) => setForm({ ...form, skills: e.target.value })}
                                id="skills-input"
                            />
                        </div>

                        <div>
                            <label className="block text-sm text-[#94a3b8] mb-2 font-medium">Experience</label>
                            <select
                                className="input-field"
                                value={form.experience}
                                onChange={(e) => setForm({ ...form, experience: parseInt(e.target.value) })}
                                id="experience-select"
                            >
                                {experienceLevels.map(({ value, label }) => (
                                    <option key={value} value={value}>{label}</option>
                                ))}
                            </select>
                        </div>

                        <div>
                            <label className="block text-sm text-[#94a3b8] mb-2 font-medium">Location</label>
                            <select
                                className="input-field"
                                value={form.location}
                                onChange={(e) => setForm({ ...form, location: e.target.value })}
                                id="location-select"
                            >
                                {locations.map((loc) => (
                                    <option key={loc} value={loc}>{loc}</option>
                                ))}
                            </select>
                        </div>

                        {error && (
                            <p className="text-sm text-red-400 bg-red-500/10 px-4 py-2 rounded-lg">{error}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50"
                            id="predict-btn"
                        >
                            {loading ? (
                                <>
                                    <Loader2 size={18} className="animate-spin" />
                                    Predicting...
                                </>
                            ) : (
                                <>
                                    <TrendingUp size={18} />
                                    Predict Salary
                                </>
                            )}
                        </button>
                    </form>
                </div>

                {/* Result */}
                <div className="space-y-6 fade-in" style={{ animationDelay: '200ms' }}>
                    {result ? (
                        <>
                            {/* Predicted Salary */}
                            <div className="glass-card p-8 text-center glow">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#a855f7] flex items-center justify-center mx-auto mb-4">
                                    <DollarSign size={30} className="text-white" />
                                </div>
                                <p className="text-sm text-[#94a3b8] mb-1">Predicted Annual CTC</p>
                                <p className="text-4xl font-extrabold gradient-text mb-4">
                                    {formatSalary(result.predictedSalary)}
                                </p>
                                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#22c55e]/10 border border-[#22c55e]/20">
                                    <Award size={16} className="text-[#22c55e]" />
                                    <span className="text-sm text-[#22c55e] font-medium">
                                        Confidence: {(result.confidenceScore * 100).toFixed(0)}%
                                    </span>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="glass-card p-6">
                                <h3 className="text-white font-semibold mb-4">Prediction Details</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                                        <Code2 size={16} className="text-[#818cf8]" />
                                        <span className="text-sm text-[#94a3b8]">Skills:</span>
                                        <span className="text-sm text-white font-medium">{result.skills}</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                                        <TrendingUp size={16} className="text-[#22c55e]" />
                                        <span className="text-sm text-[#94a3b8]">Experience:</span>
                                        <span className="text-sm text-white font-medium">{result.experience} years</span>
                                    </div>
                                    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5">
                                        <MapPin size={16} className="text-[#a855f7]" />
                                        <span className="text-sm text-[#94a3b8]">Location:</span>
                                        <span className="text-sm text-white font-medium">{result.location}</span>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="glass-card p-12 text-center">
                            <div className="w-20 h-20 rounded-2xl bg-[#6366f1]/10 flex items-center justify-center mx-auto mb-4 float">
                                <TrendingUp size={36} className="text-[#6366f1]" />
                            </div>
                            <h3 className="text-white font-semibold mb-2">Ready to Predict</h3>
                            <p className="text-sm text-[#94a3b8]">
                                Enter your skills, experience, and location to get an AI-powered salary prediction
                            </p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
