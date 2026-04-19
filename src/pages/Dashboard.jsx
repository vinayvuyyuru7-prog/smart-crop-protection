import React from 'react';
import { Link } from 'react-router-dom';
import { useDetection } from '../context/DetectionContext';
import { formatTimestamp } from '../utils/aiDetect';

export default function Dashboard() {
  const { logs, alarmOn, lightsOn, battery, clearAlerts } = useDetection();
  const latest = logs[0] || null;

  const statusCards = [
    {
      icon: latest ? latest.emoji : '👁️',
      label: 'Detection Type',
      value: latest ? (latest.animal || latest.type) : 'No Detection',
      badge: latest ? (latest.type === 'Animal' ? 'danger' : latest.type === 'Human' ? 'warning' : 'success') : null,
      sub: latest ? formatTimestamp(latest.timestamp).full : '—',
    },
    {
      icon: '🔊',
      label: 'Alarm Status',
      value: alarmOn ? 'ACTIVE' : 'INACTIVE',
      statusClass: alarmOn ? 'status-on' : 'status-off',
      sub: alarmOn ? 'Playing alert sound' : 'System standby',
      active: alarmOn,
    },
    {
      icon: '💡',
      label: 'Lights Status',
      value: lightsOn ? 'ON' : 'OFF',
      statusClass: lightsOn ? 'status-on' : 'status-off',
      sub: lightsOn ? 'Field lights activated' : 'Lights off',
      active: lightsOn,
    },
    {
      icon: '☀️',
      label: 'Solar Battery',
      value: `${battery}%`,
      sub: battery > 80 ? 'Fully charged' : battery > 40 ? 'Good charge' : 'Low — check panels',
      battery: battery,
    },
  ];

  return (
    <div className="page animate-fade">
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="section-tag">📊 Live Status</span>
            <h2>System Dashboard</h2>
            <p style={{ marginTop: '0.3rem' }}>Real-time monitoring of your SmartCrop protection system.</p>
          </div>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
            {(alarmOn || lightsOn) && (
              <button className="btn btn-danger btn-sm" onClick={clearAlerts}>🔕 Silence Alarm</button>
            )}
            <Link to="/detect" className="btn btn-primary btn-sm">🤖 New Detection</Link>
          </div>
        </div>

        {/* Alarm banner */}
        {alarmOn && (
          <div className="card alarm-active animate-pulse" style={{ marginBottom: '1.5rem', background: 'rgba(229,62,62,0.12)', borderColor: 'var(--danger)', display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '2.5rem' }}>🚨</span>
            <div>
              <div style={{ fontWeight: 800, color: '#fc8181', fontSize: '1.05rem' }}>ALERT ACTIVE — Intruder Detected!</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{latest?.animal || latest?.type} detected in field. Alarm and lights are ON.</div>
            </div>
            <button className="btn btn-sm" onClick={clearAlerts} style={{ marginLeft: 'auto', background: 'rgba(229,62,62,0.2)', color: '#fc8181', border: '1px solid rgba(229,62,62,0.3)' }}>
              🔕 Dismiss
            </button>
          </div>
        )}

        {/* Status cards */}
        <div className="grid-4" style={{ marginBottom: '2rem' }}>
          {statusCards.map((card, i) => (
            <div key={i} className={`card ${card.active ? 'alarm-active' : ''}`} style={{ textAlign: 'center', padding: '1.5rem 1rem' }}>
              <div style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>{card.icon}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.3rem', letterSpacing: '0.06em' }}>{card.label}</div>
              <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-primary)' }} className={card.statusClass || ''}>
                {card.value}
              </div>
              {card.battery !== undefined && (
                <div className="progress-bar-wrap" style={{ margin: '0.5rem 0' }}>
                  <div className="progress-bar" style={{ width: `${card.battery}%` }} />
                </div>
              )}
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>{card.sub}</div>
              {card.badge && <span className={`badge badge-${card.badge}`} style={{ marginTop: '0.5rem' }}>{latest?.type}</span>}
            </div>
          ))}
        </div>

        {/* Latest detection detail */}
        {latest ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px,1fr))', gap: '1.5rem' }}>
            <div className="card">
              <h3 style={{ marginBottom: '1.2rem', fontSize: '1rem' }}>🔥 Latest Detection</h3>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1rem' }}>
                <span style={{ fontSize: '3rem' }}>{latest.emoji}</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: '1.2rem', color: 'var(--text-primary)' }}>
                    {latest.animal || latest.type}
                  </div>
                  <div><span className={`badge badge-${latest.color === 'danger' ? 'danger' : latest.color === 'warning' ? 'warning' : 'success'}`}>{latest.type}</span></div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                    Confidence: <strong style={{ color: 'var(--text-secondary)' }}>{latest.confidence}%</strong>
                  </div>
                </div>
              </div>
              <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 8, padding: '0.8rem', marginBottom: '0.8rem' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.3rem' }}>DAMAGE POTENTIAL</div>
                <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{latest.damage}</p>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', borderTop: '1px solid var(--border)', paddingTop: '0.8rem' }}>
                ⏱️ {formatTimestamp(latest.timestamp).full}
              </div>
            </div>

            <div className="card">
              <h3 style={{ marginBottom: '1.2rem', fontSize: '1rem' }}>📋 System Actions</h3>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {latest.precautions.map((p, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', padding: '0.7rem 0.8rem', background: 'rgba(45,122,58,0.07)', borderRadius: 8, border: '1px solid rgba(45,122,58,0.15)', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--primary-light)' }}>✓</span> {p}
                  </li>
                ))}
              </ul>
              <div style={{ marginTop: '1.2rem' }}>
                <Link to="/alerts" className="btn btn-outline btn-sm" style={{ width: '100%', justifyContent: 'center' }}>📋 View All Logs</Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="card">
            <div className="empty-state">
              <div className="empty-icon">📡</div>
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>No Detection Yet</h3>
              <p>System is standing by. Upload an image to start monitoring.</p>
              <Link to="/detect" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>🤖 Start Detection</Link>
            </div>
          </div>
        )}

        {/* Log count stat */}
        {logs.length > 0 && (
          <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            {[
              { label: 'Total Events', value: logs.length, icon: '📊' },
              { label: 'Animal Events', value: logs.filter(l => l.type === 'Animal').length, icon: '🐒' },
              { label: 'Human Events', value: logs.filter(l => l.type === 'Human').length, icon: '🧑' },
              { label: 'Safe Scans', value: logs.filter(l => l.type === 'Safe').length, icon: '✅' },
            ].map((s, i) => (
              <div key={i} className="card" style={{ flex: '1 1 140px', textAlign: 'center', padding: '1.2rem' }}>
                <div style={{ fontSize: '1.6rem' }}>{s.icon}</div>
                <div style={{ fontWeight: 800, fontSize: '1.8rem', color: 'var(--text-primary)', margin: '0.3rem 0' }}>{s.value}</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>{s.label}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
