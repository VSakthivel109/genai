'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TrendingUp, ShoppingCart, Zap, Search, BrainCircuit, BarChart3, ArrowRight } from 'lucide-react';

const PRODUCTS = [
    { id: 1, name: "Neon Runner 2049", category: "Footwear", price: "$129.99", score: 98, trend: "High", image: "linear-gradient(45deg, #FF0080, #7928CA)", sales_forecast: "+15%" },
    { id: 2, name: "Cyber Jacket Pro", category: "Apparel", price: "$249.50", score: 95, trend: "Rising", image: "linear-gradient(45deg, #4299E1, #3182CE)", sales_forecast: "+8%" },
    { id: 3, name: "Holo-Visor X1", category: "Accessories", price: "$89.00", score: 92, trend: "Stable", image: "linear-gradient(45deg, #00B5D8, #319795)", sales_forecast: "+2%" },
    { id: 4, name: "Quantum Kicks", category: "Footwear", price: "$159.99", score: 89, trend: "High", image: "linear-gradient(45deg, #ECC94B, #D69E2E)", sales_forecast: "+12%" },
    { id: 5, name: "Neural Link Band", category: "Tech", price: "$299.99", score: 88, trend: "New", image: "linear-gradient(45deg, #F56565, #C53030)", sales_forecast: "Unknown" },
    { id: 6, name: "Stealth Bag", category: "Accessories", price: "$79.50", score: 85, trend: "Stable", image: "linear-gradient(45deg, #805AD5, #6B46C1)", sales_forecast: "-1%" },
];

export default function Recommendations() {
    const [searchQuery, setSearchQuery] = useState('');
    const [showInsights, setShowInsights] = useState<number | null>(null);

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header Section */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '2rem' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <BrainCircuit size={32} className="text-primary" style={{ color: 'var(--primary)' }} />
                        <h2 style={{ fontSize: '2rem', fontWeight: '800', margin: 0, background: 'linear-gradient(to right, #fff, #94a3b8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Predictive Engine
                        </h2>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>AI-driven inventory suggestions based on predictive market analysis.</p>
                </div>

                <div className="glass-panel" style={{ padding: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(0,0,0,0.3)' }}>
                    <Search size={20} style={{ marginLeft: '0.5rem', color: 'var(--text-muted)' }} />
                    <input
                        type="text"
                        placeholder="Ask AI: 'What sells best on rainy days?'"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            background: 'transparent',
                            border: 'none',
                            padding: '0.5rem',
                            color: 'white',
                            width: '300px',
                            outline: 'none'
                        }}
                    />
                    <button className="btn-primary" style={{ padding: '0.5rem 1rem', borderRadius: '8px' }}>
                        Analyze
                    </button>
                </div>
            </div>

            {/* AI Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
                {[
                    { label: 'Market Sentiment', value: 'Bullish', delta: '+12%', color: '#4ade80' },
                    { label: 'Predicted Traffic', value: 'High', delta: '840 visitors', color: 'var(--secondary)' },
                    { label: 'Conversion Probability', value: '98.4%', delta: '+2.1%', color: 'var(--primary)' }
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        className="glass-panel"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        style={{ padding: '1.5rem', position: 'relative', overflow: 'hidden' }}
                    >
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.5rem' }}>{stat.label}</p>
                            <h3 style={{ fontSize: '1.75rem', fontWeight: 'bold' }}>{stat.value}</h3>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem', color: stat.color, fontSize: '0.875rem', fontWeight: '600' }}>
                                <TrendingUp size={16} />
                                {stat.delta}
                            </div>
                        </div>
                        <div style={{
                            position: 'absolute',
                            right: '-20px',
                            top: '-20px',
                            width: '100px',
                            height: '100px',
                            background: stat.color,
                            opacity: 0.1,
                            borderRadius: '50%',
                            filter: 'blur(40px)'
                        }} />
                    </motion.div>
                ))}
            </div>

            {/* Product Grid */}
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Zap size={20} color="var(--accent)" /> Recommended Stocking
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {PRODUCTS.map((product, i) => (
                    <motion.div
                        key={product.id}
                        className="card"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        onHoverStart={() => setShowInsights(product.id)}
                        onHoverEnd={() => setShowInsights(null)}
                        style={{ position: 'relative', cursor: 'pointer' }}
                    >
                        {/* Product Image Area */}
                        <div style={{
                            height: '180px',
                            background: product.image,
                            borderRadius: '8px',
                            marginBottom: '1rem',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div style={{
                                position: 'absolute',
                                top: '10px',
                                right: '10px',
                                background: 'rgba(0,0,0,0.6)',
                                padding: '4px 10px',
                                borderRadius: '20px',
                                backdropFilter: 'blur(4px)',
                                fontSize: '0.75rem',
                                fontWeight: 'bold',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                border: '1px solid rgba(255,255,255,0.1)'
                            }}>
                                <TrendingUp size={12} color={product.trend === "High" ? "#48BB78" : "white"} />
                                {product.trend} Demand
                            </div>

                            {/* Overlay Insights */}
                            <AnimatePresence>
                                {showInsights === product.id && (
                                    <motion.div
                                        initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                                        animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
                                        exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
                                        style={{
                                            position: 'absolute',
                                            inset: 0,
                                            background: 'rgba(0,0,0,0.4)',
                                            display: 'flex',
                                            flexDirection: 'column',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            padding: '1.5rem'
                                        }}
                                    >
                                        <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', fontWeight: 'bold', marginBottom: '0.5rem' }}>AI Reason</p>
                                        <p style={{ textAlign: 'center', fontSize: '0.9rem' }}>
                                            Matches local purchase patterns for 18-25 demographic in rainy weather.
                                        </p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Details */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                            <div>
                                <h3 style={{ fontSize: '1.25rem', fontWeight: '700' }}>{product.name}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{product.category}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ fontWeight: '700', color: 'white', fontSize: '1.1rem' }}>{product.price}</span>
                                <div style={{ fontSize: '0.75rem', color: '#4ade80' }}>
                                    {product.sales_forecast} this week
                                </div>
                            </div>
                        </div>

                        {/* Metrics */}
                        <div style={{
                            padding: '1rem',
                            background: 'rgba(255,255,255,0.03)',
                            borderRadius: '8px',
                            display: 'grid',
                            gridTemplateColumns: '1fr 1fr',
                            gap: '1rem'
                        }}>
                            <div>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>AI Score</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '4px' }}>
                                    <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                                        <div style={{ width: `${product.score}%`, height: '100%', background: 'var(--primary)' }}></div>
                                    </div>
                                    <span style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>{product.score}</span>
                                </div>
                            </div>
                            <div>
                                <p style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Velocity</p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '4px' }}>
                                    <BarChart3 size={14} color="var(--accent)" />
                                    <span style={{ fontSize: '0.875rem', fontWeight: 'bold' }}>High</span>
                                </div>
                            </div>
                        </div>

                        <button className="btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '0.75rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
                            View Analysis <ArrowRight size={16} />
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
