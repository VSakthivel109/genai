'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ScanFace, Lock, ArrowRight } from 'lucide-react';

interface LoginProps {
  onLogin: () => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      onLogin();
    }, 1500);
  };

  return (
    <div className="login-container">
      <motion.div 
        className="login-bg-blob"
        animate={{ 
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity }}
        style={{ top: '-10%', left: '-10%' }}
      />
      <motion.div 
        className="login-bg-blob"
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, -60, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, delay: 2 }}
        style={{ bottom: '-10%', right: '-10%', background: 'var(--accent)', opacity: 0.15 }}
      />

      <motion.div 
        className="glass-panel login-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ 
            display: 'inline-flex', 
            padding: '12px', 
            background: 'rgba(255,255,255,0.1)', 
            borderRadius: '16px',
            marginBottom: '1rem',
            boxShadow: '0 0 20px var(--primary-glow)'
          }}>
            <Sparkles size={32} color="var(--primary)" />
          </div>
          <h1 className="gradient-text" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
            SmartRetail AI
          </h1>
          <p style={{ color: 'var(--text-muted)' }}>Next-Gen Store Management</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ position: 'relative', marginBottom: '1rem' }}>
            <ScanFace size={20} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              placeholder="Store ID / Admin User" 
              className="input-field" 
              style={{ paddingLeft: '40px' }}
              defaultValue="admin"
            />
          </div>
          
          <div style={{ position: 'relative', marginBottom: '2rem' }}>
            <Lock size={20} style={{ position: 'absolute', left: '12px', top: '14px', color: 'var(--text-muted)' }} />
            <input 
              type="password" 
              placeholder="Password" 
              className="input-field" 
              style={{ paddingLeft: '40px' }}
              defaultValue="password"
            />
          </div>

          <motion.button 
            className="btn-primary" 
            style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px' }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
          >
            {loading ? 'Authenticating...' : (
              <>
                Access Dashboard <ArrowRight size={18} />
              </>
            )}
          </motion.button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', color: 'var(--text-muted)', fontSize: '0.875rem' }}>
          Protected by Quantum Encryption
        </p>
      </motion.div>
    </div>
  );
}
