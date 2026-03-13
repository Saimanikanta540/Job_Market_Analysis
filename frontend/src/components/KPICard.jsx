import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function KPICard({ title, value, icon: Icon, trend, color = '#6366f1', delay = 0 }) {
    const trendIcon =
        trend > 0 ? <TrendingUp size={14} /> :
            trend < 0 ? <TrendingDown size={14} /> :
                <Minus size={14} />;

    const trendColor =
        trend > 0 ? 'text-[#22c55e]' :
            trend < 0 ? 'text-[#ef4444]' :
                'text-[#94a3b8]';

    return (
        <div
            className="glass-card p-6 fade-in"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="flex items-start justify-between mb-4">
                <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: `${color}15` }}
                >
                    {Icon && <Icon size={22} style={{ color }} />}
                </div>
                {trend !== undefined && (
                    <div className={`flex items-center gap-1 text-xs font-medium ${trendColor} px-2 py-1 rounded-full bg-white/5`}>
                        {trendIcon}
                        <span>{Math.abs(trend)}%</span>
                    </div>
                )}
            </div>
            <h3 className="text-[#94a3b8] text-sm font-medium mb-1">{title}</h3>
            <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
        </div>
    );
}
