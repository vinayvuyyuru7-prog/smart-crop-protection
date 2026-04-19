import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDetection } from '../context/DetectionContext';
import { formatTimestamp } from '../utils/aiDetect';

const FILTERS = [
  { key: 'all',    label: '📋 All' },
  { key: 'Animal', label: '🐒 Animals' },
  { key: 'Human',  label: '🧑 Humans' },
  { key: 'Safe',   label: '✅ Safe' },
];

export default function Alerts() {
  const { logs, clearLogs } = useDetection();
  const [filter, setFilter] = useState('all');

  const filtered = filter === 'all' ? logs : logs.filter(l => l.type === filter);

  const actionLabel = (log) => {
    if (log.type === 'Animal') return '🔊 Alarm ON + 💡 Lights ON';
    if (log.type === 'Human') return '💡 Lights ON + 📱 Alert Sent';
    return '✅ No Action Needed';
  };

  return (
    <div className="page animate-fade">
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span className="section-tag">🚨 Detection Log</span>
            <h2>Alerts & Events</h2>
            <p style={{ marginTop: '0.3rem' }}>All detection events with timestamps, sorted latest first.</p>
          </div>
          {logs.length > 0 && (
            <button className="btn btn-danger btn-sm" onClick={clearLogs} style={{ alignSelf: 'flex-start' }}>🗑️ Clear All Logs</button>
          )}
        </div>

        {/* Filter buttons */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`btn btn-sm ${filter === f.key ? 'btn-primary' : 'btn-outline'}`}
            >
              {f.label}
              {f.key !== 'all' && (
                <span style={{ marginLeft: '0.3rem', opacity: 0.8 }}>
                  ({f.key === 'all' ? logs.length : logs.filter(l => l.type === f.key).length})
                </span>
              )}
              {f.key === 'all' && <span style={{ marginLeft: '0.3rem', opacity: 0.8 }}>({logs.length})</span>}
            </button>
          ))}
        </div>

        {/* Results */}
        {filtered.length === 0 ? (
          <div className="card">
            <div className="empty-state">
              <div className="empty-icon">🌿</div>
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                {logs.length === 0 ? 'No detections yet' : `No ${filter} events`}
              </h3>
              <p>
                {logs.length === 0
                  ? '👉 Upload an image to start monitoring.'
                  : `Switch filter to see other event types.`}
              </p>
              {logs.length === 0 && (
                <Link to="/detect" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>🤖 Start Detection</Link>
              )}
            </div>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table className="log-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Type</th>
                      <th>Species / Detail</th>
                      <th>Confidence</th>
                      <th>Actions Taken</th>
                      <th>Date</th>
                      <th>Time</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((log, i) => {
                      const { date, time } = formatTimestamp(log.timestamp);
                      return (
                        <tr key={log.id}>
                          <td style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{filtered.length - i}</td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                              <span>{log.emoji}</span>
                              <span className={`badge badge-${log.color === 'danger' ? 'danger' : log.color === 'warning' ? 'warning' : 'success'}`}>{log.type}</span>
                            </div>
                          </td>
                          <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{log.animal || '—'}</td>
                          <td>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                              <div style={{ width: 50, height: 6, background: 'rgba(255,255,255,0.08)', borderRadius: 3, overflow: 'hidden' }}>
                                <div style={{ width: `${log.confidence}%`, height: '100%', background: log.color === 'danger' ? '#e53e3e' : log.color === 'warning' ? '#f6c90e' : '#38a169', borderRadius: 3 }} />
                              </div>
                              <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{log.confidence}%</span>
                            </div>
                          </td>
                          <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{actionLabel(log)}</td>
                          <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{date}</td>
                          <td style={{ fontSize: '0.82rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>{time}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile cards */}
            <div style={{ display: 'none' }} className="mobile-log-cards">
              {filtered.map((log, i) => {
                const { date, time } = formatTimestamp(log.timestamp);
                return (
                  <div key={log.id} className="card" style={{ marginBottom: '0.75rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <span style={{ fontSize: '1.5rem' }}>{log.emoji}</span>
                        <div>
                          <div style={{ fontWeight: 700 }}>{log.animal || log.type}</div>
                          <span className={`badge badge-${log.color === 'danger' ? 'danger' : log.color === 'warning' ? 'warning' : 'success'}`}>{log.type}</span>
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                        <div>{date}</div>
                        <div>{time}</div>
                      </div>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{actionLabel(log)}</div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '1rem', fontSize: '0.82rem', color: 'var(--text-muted)', textAlign: 'right' }}>
              Showing {filtered.length} of {logs.length} events · Sorted latest first
            </div>
          </>
        )}
      </div>

      <style>{`
        @media (max-width: 640px) {
          .log-table { display: none; }
          .mobile-log-cards { display: block !important; }
        }
      `}</style>
    </div>
  );
}
