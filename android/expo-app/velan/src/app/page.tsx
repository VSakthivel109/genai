'use client';
import { useState } from 'react';
import { Home as HomeIcon, Grid, Settings, LogOut, Package, BarChart2 } from 'lucide-react';
import Login from '@/components/Login';
import Recommendations from '@/components/Recommendations';
import Arrangement from '@/components/Arrangement'; // Ensure this matches filename
import { clsx } from 'clsx';

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'recommendations' | 'arrangement'>('recommendations');

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="grid-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', padding: '0 0.5rem' }}>
          <div style={{ width: '32px', height: '32px', background: 'linear-gradient(135deg, var(--primary), var(--secondary))', borderRadius: '8px' }}></div>
          <span style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>SmartRetail</span>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <button
            onClick={() => setActiveTab('recommendations')}
            className={clsx('nav-link', activeTab === 'recommendations' && 'active')}
            style={{ background: 'none', border: 'none', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '1rem' }}
          >
            <HomeIcon size={20} />
            Dashboard
          </button>

          <button
            onClick={() => setActiveTab('arrangement')}
            className={clsx('nav-link', activeTab === 'arrangement' && 'active')}
            style={{ background: 'none', border: 'none', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '1rem' }}
          >
            <Grid size={20} />
            Shelf Optimizer
          </button>

          <button
            className="nav-link"
            style={{ background: 'none', border: 'none', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '1rem', opacity: 0.5 }}
          >
            <Package size={20} />
            Inventory
          </button>

          <button
            className="nav-link"
            style={{ background: 'none', border: 'none', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '1rem', opacity: 0.5 }}
          >
            <BarChart2 size={20} />
            Analytics
          </button>
        </nav>

        <div style={{ marginTop: 'auto', borderTop: '1px solid var(--border-light)', paddingTop: '1.5rem' }}>
          <button
            className="nav-link"
            style={{ background: 'none', border: 'none', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '1rem', width: '100%' }}
          >
            <Settings size={20} />
            Settings
          </button>
          <button
            className="nav-link"
            onClick={() => setIsLoggedIn(false)}
            style={{ background: 'none', border: 'none', textAlign: 'left', display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', fontSize: '1rem', width: '100%', color: '#ef4444', marginTop: '0.5rem' }}
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Welcome back, Admin</h1>
            <p style={{ color: 'var(--text-muted)' }}>Here's what's happening in your store today.</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <div className="glass-panel" style={{ padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div style={{ width: '8px', height: '8px', background: '#4ade80', borderRadius: '50%' }}></div>
              <span style={{ fontSize: '0.875rem' }}>System Operational</span>
            </div>
            <div style={{ width: '40px', height: '40px', background: 'var(--bg-surface)', borderRadius: '50%', border: '1px solid var(--border-light)' }}></div>
          </div>
        </header>

        {activeTab === 'recommendations' && <Recommendations />}
        {activeTab === 'arrangement' && <Arrangement />}
      </main>
    </div>
  );
}
