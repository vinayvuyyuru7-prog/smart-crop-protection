import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useDetection } from '../context/DetectionContext';

const navItems = [
  { to: '/',          label: 'Home',      icon: '🏠' },
  { to: '/detect',    label: 'Detect',    icon: '🤖' },
  { to: '/dashboard', label: 'Dashboard', icon: '📊' },
  { to: '/alerts',    label: 'Alerts',    icon: '🚨' },
  { to: '/analytics', label: 'Analytics', icon: '📈' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { alarmOn, logs } = useDetection();
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 1000,
      background: scrolled ? 'rgba(13,31,18,0.95)' : 'rgba(13,31,18,0.7)',
      backdropFilter: 'blur(20px)',
      borderBottom: '1px solid rgba(255,255,255,0.07)',
      transition: 'background 0.3s',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
        {/* Logo */}
        <NavLink to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.1rem' }}>
          <span style={{ fontSize: '1.6rem' }}>🌱</span>
          <span style={{ background: 'linear-gradient(135deg, #3fa352, #f5a623)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            SmartCrop AI
          </span>
          {alarmOn && <span style={{ fontSize: '0.65rem', background: '#e53e3e', color: '#fff', padding: '2px 7px', borderRadius: '50px', fontWeight: 700, letterSpacing: '0.05em', animation: 'pulse 1.2s ease-in-out infinite' }}>● ALARM</span>}
        </NavLink>

        {/* Desktop nav */}
        <nav style={{ display: 'flex', gap: '0.25rem' }} className="desktop-nav">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.45rem 0.9rem',
                borderRadius: '8px',
                fontSize: '0.88rem',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#2d7a3a' : 'rgba(240,253,244,0.7)',
                background: isActive ? 'rgba(45,122,58,0.18)' : 'transparent',
                transition: 'all 0.2s',
              })}
            >
              <span>{item.icon}</span>
              {item.label}
              {item.to === '/alerts' && logs.length > 0 && (
                <span style={{ background: '#e53e3e', color: '#fff', borderRadius: '50px', fontSize: '0.7rem', padding: '1px 6px', fontWeight: 700 }}>
                  {logs.length}
                </span>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Hamburger */}
        <button
          id="nav-hamburger"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.4rem', color: 'var(--text-primary)', display: 'none' }}
          className="hamburger-btn"
        >
          {open ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <nav style={{ padding: '1rem 1.5rem 1.5rem', borderTop: '1px solid rgba(255,255,255,0.07)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              style={({ isActive }) => ({
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.7rem 1rem',
                borderRadius: '8px',
                fontSize: '0.95rem',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? '#3fa352' : 'rgba(240,253,244,0.8)',
                background: isActive ? 'rgba(45,122,58,0.15)' : 'transparent',
              })}
            >
              {item.icon} {item.label}
            </NavLink>
          ))}
        </nav>
      )}

      <style>{`
        @media (max-width: 700px) {
          .desktop-nav { display: none !important; }
          .hamburger-btn { display: block !important; }
        }
      `}</style>
    </header>
  );
}
