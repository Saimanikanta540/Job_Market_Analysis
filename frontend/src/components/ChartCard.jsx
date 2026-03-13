export default function ChartCard({ title, subtitle, children, delay = 0 }) {
    return (
        <div
            className="glass-card p-6 fade-in"
            style={{ animationDelay: `${delay}ms` }}
        >
            <div className="mb-4">
                <h3 className="text-white font-semibold text-lg">{title}</h3>
                {subtitle && <p className="text-[#64748b] text-sm mt-0.5">{subtitle}</p>}
            </div>
            <div className="w-full" style={{ height: 280 }}>
                {children}
            </div>
        </div>
    );
}
