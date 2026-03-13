import { useEffect, useState } from 'react';
import {
    BarChart, Bar, LineChart, Line, PieChart, Pie, AreaChart, Area,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, Legend
} from 'recharts';
import { Briefcase, DollarSign, Zap, MapPin, Loader2 } from 'lucide-react';
import KPICard from '../components/KPICard.jsx';
import ChartCard from '../components/ChartCard.jsx';
import { dashboardAPI } from '../services/api.js';

const COLORS = ['#6366f1', '#a855f7', '#ec4899', '#f59e0b', '#22c55e', '#3b82f6', '#ef4444', '#14b8a6'];

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-[#1e293b] border border-white/10 rounded-lg px-4 py-3 shadow-xl">
            <p className="text-sm font-medium text-white mb-1">{label}</p>
            {payload.map((p, i) => (
                <p key={i} className="text-xs text-[#94a3b8]">
                    {p.name}: <span style={{ color: p.color }} className="font-semibold">{typeof p.value === 'number' ? p.value.toLocaleString() : p.value}</span>
                </p>
            ))}
        </div>
    );
};

export default function Dashboard() {
    const [metrics, setMetrics] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        dashboardAPI.getMetrics()
            .then((res) => setMetrics(res.data))
            .catch((err) => {
                console.error('Failed to load metrics', err);
                // Fallback mock data
                setMetrics({
                    totalJobs: 1250,
                    averageSalary: 1150000,
                    topSkill: 'python',
                    topLocation: 'Bangalore',
                    topSkills: [
                        { skill: 'python', count: 450 }, { skill: 'javascript', count: 380 },
                        { skill: 'react', count: 320 }, { skill: 'java', count: 300 },
                        { skill: 'sql', count: 280 }, { skill: 'docker', count: 250 },
                        { skill: 'aws', count: 220 }, { skill: 'machine learning', count: 200 },
                        { skill: 'typescript', count: 180 }, { skill: 'node.js', count: 160 },
                    ],
                    salaryTrends: [
                        { experience: '0-1 yrs', averageSalary: 350000 },
                        { experience: '1-3 yrs', averageSalary: 550000 },
                        { experience: '3-5 yrs', averageSalary: 850000 },
                        { experience: '5-8 yrs', averageSalary: 1200000 },
                        { experience: '8-12 yrs', averageSalary: 1800000 },
                        { experience: '12+ yrs', averageSalary: 2500000 },
                    ],
                    locationDistribution: [
                        { location: 'Bangalore', count: 450 }, { location: 'Mumbai', count: 280 },
                        { location: 'Hyderabad', count: 190 }, { location: 'Pune', count: 150 },
                        { location: 'Delhi', count: 120 }, { location: 'Chennai', count: 60 },
                    ],
                    demandGrowth: [
                        { month: 'Jan', jobCount: 120 }, { month: 'Feb', jobCount: 150 },
                        { month: 'Mar', jobCount: 200 }, { month: 'Apr', jobCount: 180 },
                        { month: 'May', jobCount: 250 }, { month: 'Jun', jobCount: 300 },
                        { month: 'Jul', jobCount: 280 }, { month: 'Aug', jobCount: 320 },
                        { month: 'Sep', jobCount: 350 }, { month: 'Oct', jobCount: 400 },
                        { month: 'Nov', jobCount: 380 }, { month: 'Dec', jobCount: 420 },
                    ],
                });
            })
            .finally(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <Loader2 size={40} className="text-[#6366f1] animate-spin" />
            </div>
        );
    }

    const formatSalary = (val) => {
        if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
        if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
        return `₹${val}`;
    };

    return (
        <div className="p-6 max-w-7xl mx-auto">
            <div className="mb-8 fade-in">
                <h1 className="text-2xl font-bold text-white mb-1">Analytics Dashboard</h1>
                <p className="text-[#64748b]">Real-time job market intelligence powered by AI</p>
            </div>

            {/* KPI Cards */}
            <div className="dashboard-grid mb-8">
                <KPICard title="Total Jobs Analyzed" value={metrics.totalJobs?.toLocaleString()} icon={Briefcase} trend={12} color="#6366f1" delay={0} />
                <KPICard title="Average Salary" value={formatSalary(metrics.averageSalary)} icon={DollarSign} trend={8} color="#22c55e" delay={100} />
                <KPICard title="Top In-Demand Skill" value={metrics.topSkill} icon={Zap} trend={15} color="#f59e0b" delay={200} />
                <KPICard title="Most Hiring Location" value={metrics.topLocation} icon={MapPin} trend={5} color="#a855f7" delay={300} />
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Bar Chart — Top Skills */}
                <ChartCard title="Top 10 In-Demand Skills" subtitle="Based on job listing frequency" delay={400}>
                    <ResponsiveContainer>
                        <BarChart data={metrics.topSkills} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="skill" tick={{ fill: '#94a3b8', fontSize: 11 }} angle={-30} textAnchor="end" height={60} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="count" name="Job Count" radius={[6, 6, 0, 0]}>
                                {metrics.topSkills?.map((_, i) => (
                                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </ChartCard>

                {/* Line Chart — Salary Trend */}
                <ChartCard title="Salary Trend by Experience" subtitle="Average annual CTC in INR" delay={500}>
                    <ResponsiveContainer>
                        <LineChart data={metrics.salaryTrends} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="experience" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} tickFormatter={formatSalary} />
                            <Tooltip content={<CustomTooltip />} />
                            <Line type="monotone" dataKey="averageSalary" name="Avg Salary" stroke="#6366f1" strokeWidth={3} dot={{ fill: '#6366f1', r: 5 }} activeDot={{ r: 7, fill: '#818cf8' }} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartCard>

                {/* Pie Chart — Location */}
                <ChartCard title="Location Distribution" subtitle="Jobs by hiring city" delay={600}>
                    <ResponsiveContainer>
                        <PieChart>
                            <Pie
                                data={metrics.locationDistribution}
                                dataKey="count"
                                nameKey="location"
                                cx="50%"
                                cy="50%"
                                outerRadius={100}
                                innerRadius={50}
                                paddingAngle={3}
                                label={({ location, percent }) => `${location} ${(percent * 100).toFixed(0)}%`}
                                labelLine={{ stroke: '#475569' }}
                            >
                                {metrics.locationDistribution?.map((_, i) => (
                                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                                ))}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>

                {/* Area Chart — Job Demand */}
                <ChartCard title="Job Demand Growth" subtitle="Monthly new job listings" delay={700}>
                    <ResponsiveContainer>
                        <AreaChart data={metrics.demandGrowth} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                            <defs>
                                <linearGradient id="demandGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} />
                            <Tooltip content={<CustomTooltip />} />
                            <Area type="monotone" dataKey="jobCount" name="Jobs" stroke="#6366f1" fill="url(#demandGradient)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>
        </div>
    );
}
