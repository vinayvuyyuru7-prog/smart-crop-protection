import React from 'react';
import { Link } from 'react-router-dom';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, ArcElement,
  Title, Tooltip, Legend, PointElement, LineElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { useDetection } from '../context/DetectionContext';
import { getTimeLabel } from '../utils/aiDetect';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Title, Tooltip, Legend, PointElement, LineElement);

const chartOpts = (title) => ({
  responsive: true,
  plugins: {
    legend: { labels: { color: '#a7c4b0', font: { family: 'Inter', size: 12 } } },
    title: { display: false },
    tooltip: {
      backgroundColor: '#1a2e1e',
      borderColor: 'rgba(45,122,58,0.4)',
      borderWidth: 1,
      titleColor: '#f0fdf4',
      bodyColor: '#a7c4b0',
    },
  },
  scales: {
    x: { ticks: { color: '#6b8f77' }, grid: { color: 'rgba(255,255,255,0.05)' } },
    y: { ticks: { color: '#6b8f77', stepSize: 1 }, grid: { color: 'rgba(255,255,255,0.05)' }, beginAtZero: true },
  },
});

const doughnutOpts = {
  responsive: true,
  plugins: {
    legend: { position: 'bottom', labels: { color: '#a7c4b0', font: { family: 'Inter', size: 12 }, padding: 16 } },
    tooltip: {
      backgroundColor: '#1a2e1e',
      borderColor: 'rgba(45,122,58,0.4)',
      borderWidth: 1,
      titleColor: '#f0fdf4',
      bodyColor: '#a7c4b0',
    },
  },
};

/** Get last N days as labels */
function lastNDays(n) {
  return Array.from({ length: n }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (n - 1 - i));
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
  });
}

function countByDay(logs, days) {
  const labels = lastNDays(days);
  return labels.map(label => {
    return logs.filter(l => {
      const d = new Date(l.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
      return d === label;
    }).length;
  });
}

function countByAnimal(logs) {
  const animals = {};
  logs.filter(l => l.type === 'Animal').forEach(l => {
    animals[l.animal] = (animals[l.animal] || 0) + 1;
  });
  return animals;
}

export default function Analytics() {
  const { logs } = useDetection();

  if (logs.length === 0) {
    return (
      <div className="page animate-fade">
        <div className="container" style={{ maxWidth: 700, textAlign: 'center' }}>
          <span className="section-tag">📈 Analytics</span>
          <div className="card" style={{ marginTop: '1.5rem' }}>
            <div className="empty-state">
              <div className="empty-icon">📊</div>
              <h3 style={{ marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>No Data Yet</h3>
              <p>Run a few detections to generate analytics charts.</p>
              <Link to="/detect" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>🤖 Start Detection</Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chart data
  const dayLabels = lastNDays(7);
  const dayCounts = countByDay(logs, 7);

  const animalCounts = countByAnimal(logs);
  const animalLabels = Object.keys(animalCounts);
  const animalValues = Object.values(animalCounts);

  const dayCount  = logs.filter(l => getTimeLabel(l.timestamp) === 'Day (6AM–6PM)').length;
  const nightCount = logs.filter(l => getTimeLabel(l.timestamp) === 'Night (6PM–6AM)').length;

  const animalTotal = logs.filter(l => l.type === 'Animal').length;
  const humanTotal  = logs.filter(l => l.type === 'Human').length;

  // Insights
  const insight = nightCount > dayCount
    ? '🌙 Most attacks occur at night — consider stronger night lighting.'
    : dayCount > nightCount
    ? '☀️ Most attacks occur during the day — maintain active daytime monitoring.'
    : '⚖️ Attacks are evenly spread across day and night.';

  return (
    <div className="page animate-fade">
      <div className="container">
        <div style={{ marginBottom: '2rem' }}>
          <span className="section-tag">📈 Analytics</span>
          <h2>Detection Analytics</h2>
          <p style={{ marginTop: '0.3rem' }}>Insights derived from your detection log data.</p>
        </div>

        {/* Summary stats */}
        <div className="grid-4" style={{ marginBottom: '2rem' }}>
          {[
            { icon: '📊', label: 'Total Detections', value: logs.length },
            { icon: '🐒', label: 'Animal Events', value: animalTotal },
            { icon: '🧑', label: 'Human Events', value: humanTotal },
            { icon: '🌙', label: 'Night Events', value: nightCount },
          ].map((s, i) => (
            <div key={i} className="card" style={{ textAlign: 'center', padding: '1.2rem' }}>
              <div style={{ fontSize: '1.8rem' }}>{s.icon}</div>
              <div style={{ fontWeight: 900, fontSize: '2rem', color: 'var(--text-primary)', margin: '0.3rem 0' }}>{s.value}</div>
              <div style={{ fontSize: '0.76rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Insight card */}
        <div className="card" style={{ marginBottom: '2rem', background: 'rgba(45,122,58,0.12)', borderColor: 'rgba(45,122,58,0.3)', display: 'flex', gap: '1rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '2rem' }}>💡</span>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--primary-light)', marginBottom: '0.2rem' }}>Key Insight</div>
            <p style={{ fontSize: '0.95rem' }}>{insight}</p>
          </div>
        </div>

        {/* Charts row */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px,1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
          {/* Chart 1: Detections per day */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>📅 Detections (Last 7 Days)</h3>
            <Bar
              data={{
                labels: dayLabels,
                datasets: [{
                  label: 'Detections',
                  data: dayCounts,
                  backgroundColor: 'rgba(45,122,58,0.6)',
                  borderColor: '#3fa352',
                  borderWidth: 2,
                  borderRadius: 6,
                }],
              }}
              options={chartOpts('Detections per Day')}
            />
          </div>

          {/* Chart 2: Animal type frequency */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>🐾 Intruder Type Breakdown</h3>
            {animalLabels.length > 0 || humanTotal > 0 ? (
              <Doughnut
                data={{
                  labels: [...animalLabels, ...(humanTotal > 0 ? ['Human'] : [])],
                  datasets: [{
                    data: [...animalValues, ...(humanTotal > 0 ? [humanTotal] : [])],
                    backgroundColor: ['#e53e3e', '#f5a623', '#3182ce', '#805ad5', '#38a169', '#f6c90e'],
                    borderColor: '#0d1f12',
                    borderWidth: 3,
                  }],
                }}
                options={doughnutOpts}
              />
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No animal detections yet</div>
            )}
          </div>
        </div>

        {/* Chart 3: Day vs Night */}
        <div className="card" style={{ maxWidth: 600 }}>
          <h3 style={{ marginBottom: '1rem', fontSize: '0.95rem' }}>🌙 Day vs Night Activity</h3>
          <Bar
            data={{
              labels: ['Day (6AM–6PM)', 'Night (6PM–6AM)'],
              datasets: [{
                label: 'Events',
                data: [dayCount, nightCount],
                backgroundColor: ['rgba(245,166,35,0.6)', 'rgba(49,130,206,0.6)'],
                borderColor: ['#f5a623', '#3182ce'],
                borderWidth: 2,
                borderRadius: 8,
              }],
            }}
            options={{
              ...chartOpts(),
              plugins: {
                ...chartOpts().plugins,
                legend: { display: false },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
