'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutGrid, RefreshCw, Layers, Eye, MousePointer2, ThermometerSun, Cuboid } from 'lucide-react';
import { clsx } from 'clsx';

const SHELF_SIZE = 12; // 3x4 grid

const INITIAL_ITEMS = [
    { id: '1', name: 'Shoes', color: '#F472B6', heat: 80 },
    { id: '2', name: 'Hats', color: '#60A5FA', heat: 40 },
    { id: '3', name: 'Bags', color: '#34D399', heat: 65 },
    { id: '4', name: 'Tech', color: '#A78BFA', heat: 95 },
    { id: '5', name: 'Socks', color: '#FBBF24', heat: 30 },
    { id: '6', name: 'Promo', color: '#EC4899', heat: 100 },
    { id: '7', name: 'Winter', color: '#93C5FD', heat: 50 },
    { id: '8', name: 'Summer', color: '#FCD34D', heat: 75 },
    null, null, null, null
];

export default function Arrangement() {
    const [items, setItems] = useState(INITIAL_ITEMS);
    const [optimizing, setOptimizing] = useState(false);
    const [viewMode, setViewMode] = useState<'standard' | 'heatmap'>('standard');

    const optimizeShelf = () => {
        setOptimizing(true);
        // Shuffle logic simulation
        setTimeout(() => {
            const filled = items.filter(x => x !== null);
            const shuffled = [...filled].sort(() => Math.random() - 0.5);
            // Sort by heat for "Smart" placement (High heat items first)
            const smartSorted = shuffled.sort((a, b) => (b?.heat || 0) - (a?.heat || 0));
            const newItems = [...smartSorted, ...Array(SHELF_SIZE - filled.length).fill(null)];
            setItems(newItems);
            setOptimizing(false);
            setViewMode('heatmap'); // Auto switch to show off the heatmap
        }, 1500);
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                        <Cuboid size={32} className="text-secondary" style={{ color: 'var(--secondary)' }} />
                        <h2 style={{ fontSize: '2rem', fontWeight: '800', margin: 0, background: 'linear-gradient(to right, #fff, #cbd5e1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                            Smart Shelf Optimizer
                        </h2>
                    </div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>Maximize sell-through with AI-arranged planograms.</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div className="glass-panel" style={{ padding: '0.25rem', display: 'flex', gap: '0.25rem', borderRadius: '8px' }}>
                        <button
                            onClick={() => setViewMode('standard')}
                            style={{
                                padding: '0.5rem 1rem',
                                background: viewMode === 'standard' ? 'rgba(255,255,255,0.1)' : 'transparent',
                                border: 'none',
                                color: viewMode === 'standard' ? 'white' : 'var(--text-muted)',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <LayoutGrid size={16} /> Standard
                        </button>
                        <button
                            onClick={() => setViewMode('heatmap')}
                            style={{
                                padding: '0.5rem 1rem',
                                background: viewMode === 'heatmap' ? 'rgba(255,255,255,0.1)' : 'transparent',
                                border: 'none',
                                color: viewMode === 'heatmap' ? '#F472B6' : 'var(--text-muted)',
                                borderRadius: '6px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem'
                            }}
                        >
                            <ThermometerSun size={16} /> Heatmap
                        </button>
                    </div>

                    <button
                        className="btn-primary"
                        onClick={optimizeShelf}
                        disabled={optimizing}
                        style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
                    >
                        <RefreshCw size={18} className={optimizing ? "spin-anim" : ""} style={{ animation: optimizing ? 'spin 1s linear infinite' : 'none' }} />
                        {optimizing ? 'Calculating Layout...' : 'Run Optimization'}
                    </button>
                </div>
            </div>

            <div className="glass-panel" style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden' }}>
                {/* Background Grid Lines for 3D effect */}
                <div style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                    pointerEvents: 'none'
                }} />

                <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', marginBottom: '2rem' }}>
                    <div style={{ textAlign: 'center' }}>
                        <h4 style={{ fontSize: '2rem', fontWeight: 'bold', color: 'white' }}>+24%</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Est. Engagement</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h4 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#4ade80' }}>$1,240</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Proj. Daily Revenue</p>
                    </div>
                    <div style={{ textAlign: 'center' }}>
                        <h4 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#F472B6' }}>98/100</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Optimization Score</p>
                    </div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(4, 1fr)',
                    gap: '1.5rem',
                    padding: '2rem',
                    background: 'rgba(0,0,0,0.2)',
                    borderRadius: '20px',
                    border: '1px solid var(--border-light)',
                    boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)'
                }}>
                    <AnimatePresence mode='popLayout'>
                        {items.map((item, index) => (
                            <motion.div
                                key={item ? item.id : `empty-${index}`}
                                layout
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{
                                    opacity: 1,
                                    scale: 1,
                                    backgroundColor: viewMode === 'heatmap' && item
                                        ? `rgba(236, 72, 153, ${item.heat / 100})` // Heatmap color intensity
                                        : (item ? item.color : 'rgba(255,255,255,0.03)')
                                }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                                style={{
                                    aspectRatio: '1',
                                    borderRadius: '16px',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: item ? 'white' : 'transparent',
                                    fontWeight: 'bold',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    cursor: 'pointer',
                                    position: 'relative',
                                    overflow: 'hidden',
                                    boxShadow: item ? '0 10px 20px -5px rgba(0,0,0,0.3)' : 'none'
                                }}
                                whileHover={{ scale: 1.05, zIndex: 10 }}
                            >
                                {item && (
                                    <>
                                        {viewMode === 'standard' ? (
                                            <>
                                                <div style={{
                                                    background: 'rgba(0,0,0,0.2)',
                                                    padding: '12px',
                                                    borderRadius: '12px',
                                                    marginBottom: '0.5rem'
                                                }}>
                                                    <LayoutGrid size={24} />
                                                </div>
                                                <span style={{ fontSize: '1rem' }}>{item.name}</span>
                                            </>
                                        ) : (
                                            <>
                                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', marginBottom: '0.25rem' }}>
                                                    <p style={{ fontSize: '1.5rem', fontWeight: '800' }}>{item.heat}%</p>
                                                </div>
                                                <p style={{ fontSize: '0.75rem', opacity: 0.8 }}>Attention</p>
                                            </>
                                        )}

                                        {optimizing && (
                                            <motion.div
                                                style={{
                                                    position: 'absolute', inset: 0, background: 'linear-gradient(45deg, transparent, rgba(255,255,255,0.4), transparent)'
                                                }}
                                                animate={{ x: ['-100%', '100%'] }}
                                                transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                                            />
                                        )}
                                    </>
                                )}
                                {!item && <div style={{
                                    border: '2px dashed rgba(255,255,255,0.1)',
                                    width: '100%', height: '100%', position: 'absolute', borderRadius: '16px'
                                }} />}
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                <div style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', display: 'flex', justifyContent: 'center', gap: '2rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Eye size={14} /> Eye Level Priority
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <MousePointer2 size={14} /> Touch Zone Optimized
                    </span>
                </div>
            </div>

            <style jsx global>{`
                @keyframes spin { 100% { transform: rotate(360deg); } }
            `}</style>
        </div>
    );
}
