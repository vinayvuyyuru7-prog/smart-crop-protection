import React from 'react';
import { Link } from 'react-router-dom';

const problems = [
  { icon: '🐒', title: 'Animal Intrusions', desc: 'Monkeys, birds, and cattle raid crops daily, causing irreversible damage before farmers can respond.' },
  { icon: '🌙', title: 'Night-time Attacks', desc: 'Over 60% of intrusions happen at night when farmers are asleep and fields are unguarded.' },
  { icon: '📉', title: '20–30% Crop Loss', desc: 'Indian farmers lose 20–30% of annual yield to wildlife intrusions — a massive economic burden.' },
];

const steps = [
  { icon: '📤', step: '01', title: 'Upload Image', desc: 'Upload a photo taken from your field camera or smartphone.' },
  { icon: '🤖', step: '02', title: 'AI Detects', desc: 'Our AI model analyzes the image and identifies threats instantly.' },
  { icon: '🚨', step: '03', title: 'System Responds', desc: 'Alarm sounds, lights activate, and the virtual system deploys precautions.' },
  { icon: '📱', step: '04', title: 'Farmer Gets Alert', desc: 'A real-time notification reaches the farmer with details of the detection.' },
];

const comparison = [
  { feature: 'Detection Speed',   traditional: '15–30 minutes',   smart: 'Instant (< 3 sec)' },
  { feature: 'Night Monitoring',  traditional: '❌ Poor',          smart: '✅ 24/7 AI Monitoring' },
  { feature: 'False Alarms',      traditional: '🔴 Very High',     smart: '🟢 Minimal' },
  { feature: 'Power Source',      traditional: 'Grid Dependent',   smart: '☀️ Solar Powered' },
  { feature: 'Real-time Alerts',  traditional: '❌ No',            smart: '✅ Instant Mobile Alert' },
  { feature: 'Data & Analytics',  traditional: '❌ None',          smart: '📊 Full Dashboard' },
];

export default function Home() {
  return (
    <div className="page animate-fade">
      {/* ── Hero ── */}
      <section style={{ textAlign: 'center', padding: '4rem 1.5rem 5rem', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 0%, rgba(45,122,58,0.18) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative' }}>
          <span className="section-tag">🌱 College Project Demo</span>
          <h1 style={{ marginBottom: '1.2rem' }}>
            <span style={{ background: 'linear-gradient(135deg, #3fa352, #f5a623)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Solar-Powered
            </span>
            <br />Smart Crop Protection
          </h1>
          <p style={{ fontSize: '1.2rem', maxWidth: 600, margin: '0 auto 2rem', color: 'rgba(167,196,176,0.9)' }}>
            AI-based intrusion detection using image analysis — protecting your crops 24/7 with virtual precision.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/detect" className="btn btn-primary" style={{ fontSize: '1.05rem', padding: '0.9rem 2rem' }}>
              🚀 Start Detection
            </Link>
            <Link to="/dashboard" className="btn btn-outline">
              📊 View Dashboard
            </Link>
          </div>
          {/* Floating badges */}
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2.5rem', flexWrap: 'wrap' }}>
            {['☀️ Solar Powered', '🤖 AI Detection', '📱 Real-time Alerts', '💾 Data Logging'].map(b => (
              <span key={b} style={{ background: 'rgba(45,122,58,0.12)', border: '1px solid rgba(45,122,58,0.25)', borderRadius: '50px', padding: '0.35rem 0.9rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Problem Statement ── */}
      <section style={{ padding: '2rem 0 4rem' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-tag">⚠️ The Problem</span>
            <h2>Why Crop Protection Matters</h2>
          </div>
          <div className="grid-3">
            {problems.map((p, i) => (
              <div key={i} className="card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{p.icon}</div>
                <h3 style={{ marginBottom: '0.7rem', color: 'var(--text-primary)' }}>{p.title}</h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── How It Works ── */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-tag">🔄 Workflow</span>
            <h2>How It Works</h2>
          </div>
          <div className="grid-4">
            {steps.map((s, i) => (
              <div key={i} className="card" style={{ textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: '0.8rem', right: '0.8rem', fontSize: '2.5rem', fontWeight: 900, color: 'rgba(45,122,58,0.1)', lineHeight: 1 }}>{s.step}</div>
                <div style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }}>{s.icon}</div>
                <h3 style={{ marginBottom: '0.5rem', fontSize: '1rem' }}>{s.title}</h3>
                <p style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>{s.desc}</p>
                {i < steps.length - 1 && (
                  <div style={{ display: 'none' }}>→</div>
                )}
              </div>
            ))}
          </div>

          {/* Arrow row on desktop */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginTop: '1.5rem', color: 'var(--primary-light)', fontSize: '1.1rem', flexWrap: 'wrap', opacity: 0.7 }}>
            {steps.map((s, i) => (
              <React.Fragment key={i}>
                <span>{s.icon}</span>
                {i < steps.length - 1 && <span>→</span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      <div className="divider" />

      {/* ── Comparison ── */}
      <section style={{ padding: '3rem 0' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <span className="section-tag">⚖️ Comparison</span>
            <h2>Traditional vs Smart AI System</h2>
          </div>
          <div className="card" style={{ overflow: 'auto', padding: 0 }}>
            <table className="log-table" style={{ minWidth: 500 }}>
              <thead>
                <tr>
                  <th>Feature</th>
                  <th>🏚️ Traditional Method</th>
                  <th style={{ color: 'var(--primary-light)' }}>🤖 SmartCrop AI</th>
                </tr>
              </thead>
              <tbody>
                {comparison.map((row, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{row.feature}</td>
                    <td style={{ color: 'var(--text-muted)' }}>{row.traditional}</td>
                    <td style={{ color: 'var(--primary-light)', fontWeight: 600 }}>{row.smart}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <div className="container">
          <div className="card" style={{ padding: '3rem 2rem', background: 'linear-gradient(135deg, rgba(45,122,58,0.2), rgba(245,166,35,0.1))', border: '1px solid rgba(45,122,58,0.3)', maxWidth: 700, margin: '0 auto' }}>
            <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🚀</div>
            <h2 style={{ marginBottom: '1rem' }}>Ready to Protect Your Crops?</h2>
            <p style={{ marginBottom: '2rem', fontSize: '1.05rem' }}>Upload an image and let AI detect threats in seconds.</p>
            <Link to="/detect" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2.5rem' }}>
              🤖 Start AI Detection
            </Link>
          </div>
          <p style={{ marginTop: '2rem', fontSize: '0.82rem', color: 'var(--text-muted)', maxWidth: 600, margin: '2rem auto 0' }}>
            📌 This project simulates hardware components like cameras and sensors using AI-based image input. All detections and logs are generated through software for demonstration purposes.
          </p>
        </div>
      </section>
    </div>
  );
}
