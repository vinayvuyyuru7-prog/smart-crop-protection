import React, { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { runAIDetection, formatTimestamp } from '../utils/aiDetect';
import { useDetection } from '../context/DetectionContext';

const DEMO_IMAGES = [
  { label: '🐒 Monkey',  filename: 'monkey_demo.jpg',  hint: 'Simulates a monkey in the field' },
  { label: '🐄 Cow',     filename: 'cow_demo.jpg',     hint: 'Simulates cattle intrusion' },
  { label: '🐦 Bird',    filename: 'bird_demo.jpg',    hint: 'Simulates bird attack on seeds' },
  { label: '🧑 Human',   filename: 'person_demo.jpg',  hint: 'Simulates human intrusion' },
];

const COLOR_MAP = { danger: '--danger', warning: '--warning', success: '--success' };
const BG_MAP    = { danger: 'rgba(229,62,62,0.1)',   warning: 'rgba(246,201,14,0.1)',  success: 'rgba(56,161,105,0.1)' };
const BD_MAP    = { danger: 'rgba(229,62,62,0.35)',  warning: 'rgba(246,201,14,0.35)', success: 'rgba(56,161,105,0.35)' };

export default function Detect() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [dragOver, setDragOver] = useState(false);
  const inputRef = useRef();
  const { addDetection } = useDetection();
  const navigate = useNavigate();

  const loadFile = (f) => {
    if (!f) return;
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowed.includes(f.type)) {
      setError('❌ Invalid file type. Please upload JPG, PNG, GIF, or WEBP.');
      return;
    }
    setError('');
    setResult(null);
    setFile(f);
    const reader = new FileReader();
    reader.onload = e => setPreview(e.target.result);
    reader.readAsDataURL(f);
  };

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDragOver(false);
    loadFile(e.dataTransfer.files[0]);
  }, []);

  const handleDemo = (filename) => {
    setError('');
    setResult(null);
    setFile({ name: filename, type: 'image/jpeg' });
    // Use a placeholder colored canvas as preview
    setPreview(getDemoPreview(filename));
  };

  const handleScan = async () => {
    if (!file) { setError('⚠️ Please upload an image or choose a demo image first.'); return; }
    setError('');
    setResult(null);
    setScanning(true);

    await new Promise(r => setTimeout(r, 2600));

    const detection = runAIDetection(file.name);
    const entry = addDetection(detection, preview);
    setResult({ ...detection, timestamp: entry.timestamp });
    setScanning(false);
  };

  const resetAll = () => {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError('');
    setScanning(false);
  };

  return (
    <div className="page animate-fade">
      <div className="container" style={{ maxWidth: 900 }}>
        <div style={{ marginBottom: '2rem' }}>
          <span className="section-tag">🤖 AI Detection</span>
          <h2>Upload Image for Detection</h2>
          <p style={{ marginTop: '0.4rem' }}>Upload a field image. Our AI will identify any intruder and trigger the appropriate response.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px,1fr))', gap: '1.5rem', alignItems: 'start' }}>
          {/* Upload Panel */}
          <div className="card" style={{ padding: '1.5rem' }}>
            <h3 style={{ marginBottom: '1.2rem', fontSize: '1rem' }}>📤 Image Upload</h3>

            {/* Upload area */}
            {!preview ? (
              <label
                htmlFor="file-upload"
                className={`upload-area ${dragOver ? 'drag-over' : ''}`}
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={handleDrop}
              >
                <input
                  id="file-upload"
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  onChange={e => loadFile(e.target.files[0])}
                />
                <div style={{ fontSize: '3rem', marginBottom: '0.8rem' }}>📸</div>
                <p style={{ fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.3rem' }}>Drag & drop or click to upload</p>
                <p style={{ fontSize: '0.82rem' }}>Supports JPG, PNG, GIF, WEBP</p>
              </label>
            ) : (
              <div style={{ position: 'relative', borderRadius: 10, overflow: 'hidden', marginBottom: '1rem' }}>
                <img src={preview} alt="Preview" style={{ width: '100%', height: 200, objectFit: 'cover', display: 'block', borderRadius: 10 }} />
                <button onClick={resetAll} style={{ position: 'absolute', top: 8, right: 8, background: 'rgba(0,0,0,0.7)', border: 'none', borderRadius: '50%', width: 30, height: 30, cursor: 'pointer', color: '#fff', fontSize: '0.9rem' }}>✕</button>
                <div style={{ position: 'absolute', bottom: 8, left: 8, background: 'rgba(0,0,0,0.7)', borderRadius: 6, padding: '4px 10px', fontSize: '0.78rem', color: '#fff' }}>
                  📁 {file?.name}
                </div>
              </div>
            )}

            {/* Error */}
            {error && <div style={{ background: 'rgba(229,62,62,0.1)', border: '1px solid rgba(229,62,62,0.3)', borderRadius: 8, padding: '0.7rem 1rem', fontSize: '0.88rem', color: '#fc8181', marginBottom: '1rem' }}>{error}</div>}

            {/* Demo images */}
            <div style={{ marginBottom: '1.2rem' }}>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '0.6rem', fontWeight: 600 }}>⚡ TRY DEMO IMAGES</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {DEMO_IMAGES.map(d => (
                  <button key={d.filename} onClick={() => handleDemo(d.filename)} className="btn btn-outline btn-sm" title={d.hint} style={{ justifyContent: 'center' }}>
                    {d.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scan button */}
            <button onClick={handleScan} disabled={scanning} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: '1rem', padding: '0.85rem' }}>
              {scanning ? '⏳ Scanning...' : '🔍 Run AI Detection'}
            </button>
          </div>

          {/* Result Panel */}
          <div>
            {scanning ? (
              <div className="card">
                <div className="scan-container">
                  <div className="scan-ring" />
                  <p style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--primary-light)' }}>Scanning image…</p>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>AI model analyzing for threats</p>
                  <div className="scan-bar-wrap" style={{ width: '100%' }}>
                    <div className="scan-bar" />
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    {['Detecting shape...', 'Classifying species...', 'Calculating confidence...'].map((s, i) => (
                      <span key={i} style={{ background: 'rgba(45,122,58,0.1)', padding: '3px 10px', borderRadius: '50px', border: '1px solid rgba(45,122,58,0.2)' }}>{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ) : result ? (
              <ResultCard result={result} onGoToDashboard={() => navigate('/dashboard')} />
            ) : (
              <div className="card" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
                <div style={{ fontSize: '4rem', opacity: 0.3, marginBottom: '1rem' }}>🤖</div>
                <p style={{ color: 'var(--text-muted)' }}>Detection result will appear here after scanning.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function ResultCard({ result, onGoToDashboard }) {
  const { date, time } = formatTimestamp(result.timestamp);
  const col = result.color;

  return (
    <div className="card animate-fade" style={{ background: BG_MAP[col], borderColor: BD_MAP[col] }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <span style={{ fontSize: '2.5rem' }}>{result.emoji}</span>
          <h3 style={{ marginTop: '0.3rem', color: 'var(--text-primary)' }}>
            {result.type === 'Animal' ? `${result.animal} Detected` : result.type === 'Human' ? 'Human Detected' : 'Area Clear'}
          </h3>
        </div>
        <span className={`badge badge-${col === 'danger' ? 'danger' : col === 'warning' ? 'warning' : 'success'}`}>
          {result.type}
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.8rem', marginBottom: '1.2rem' }}>
        {[
          { label: 'Detection Type', value: result.type },
          { label: 'Confidence', value: `${result.confidence}%` },
          result.animal && { label: 'Species', value: result.animal },
          { label: 'Alarm', value: col === 'danger' ? '🔊 ON' : '— OFF' },
          { label: 'Lights', value: col !== 'success' ? '💡 ON' : '— OFF' },
        ].filter(Boolean).map((item, i) => (
          <div key={i} style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 8, padding: '0.7rem' }}>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.2rem' }}>{item.label}</div>
            <div style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: '0.95rem' }}>{item.value}</div>
          </div>
        ))}
      </div>

      {/* Damage */}
      <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: 8, padding: '0.8rem', marginBottom: '1rem' }}>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.3rem' }}>⚠️ POSSIBLE DAMAGE</p>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{result.damage}</p>
      </div>

      {/* Precautions */}
      <div style={{ marginBottom: '1.2rem' }}>
        <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '0.5rem' }}>🛡️ ACTIONS TAKEN</p>
        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {result.precautions.map((p, i) => (
            <li key={i} style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ color: 'var(--primary-light)', fontSize: '0.7rem' }}>●</span> {p}
            </li>
          ))}
        </ul>
      </div>

      {/* Timestamp */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.8rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
          ⏱️ Detected on: <strong style={{ color: 'var(--text-secondary)' }}>{date}, {time}</strong>
        </span>
        <button className="btn btn-primary btn-sm" onClick={onGoToDashboard}>View Dashboard →</button>
      </div>
    </div>
  );
}

function getDemoPreview(filename) {
  // Return a colored SVG data URL as placeholder preview
  const colors = { monkey: '#8B4513', cow: '#D2691E', bird: '#1E90FF', person: '#708090' };
  const emojis = { monkey: '🐒', cow: '🐄', bird: '🐦', person: '🧑' };
  const key = Object.keys(colors).find(k => filename.includes(k)) || 'monkey';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240">
    <rect width="400" height="240" fill="${colors[key]}22"/>
    <rect width="400" height="240" fill="none" stroke="${colors[key]}44" stroke-width="2"/>
    <text x="200" y="120" text-anchor="middle" dominant-baseline="middle" font-size="80">${emojis[key]}</text>
    <text x="200" y="200" text-anchor="middle" font-size="16" fill="${colors[key]}cc" font-family="Inter,sans-serif">Demo: ${filename}</text>
  </svg>`;
  return `data:image/svg+xml;base64,${btoa(svg)}`;
}
