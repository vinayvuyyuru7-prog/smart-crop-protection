import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const DetectionContext = createContext(null);

const STORAGE_KEY = 'smartcrop_logs';
const ALARM_KEY = 'smartcrop_alarm';
const LIGHTS_KEY = 'smartcrop_lights';

export function DetectionProvider({ children }) {
  const [logs, setLogs] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  });
  const [alarmOn, setAlarmOn] = useState(() => JSON.parse(localStorage.getItem(ALARM_KEY)) || false);
  const [lightsOn, setLightsOn] = useState(() => JSON.parse(localStorage.getItem(LIGHTS_KEY)) || false);
  const [battery] = useState(() => Math.floor(Math.random() * 35) + 65); // 65–99%
  const [toasts, setToasts] = useState([]);

  // Persist logs
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify(logs)); }, [logs]);
  useEffect(() => { localStorage.setItem(ALARM_KEY, JSON.stringify(alarmOn)); }, [alarmOn]);
  useEffect(() => { localStorage.setItem(LIGHTS_KEY, JSON.stringify(lightsOn)); }, [lightsOn]);

  const addDetection = useCallback((result, imagePreview) => {
    const entry = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      type: result.type,
      emoji: result.emoji,
      animal: result.animal,
      confidence: result.confidence,
      damage: result.damage,
      precautions: result.precautions,
      color: result.color,
      imagePreview: imagePreview || null,
      alarmTriggered: result.type === 'Animal',
      lightsTriggered: result.type === 'Animal' || result.type === 'Human',
    };

    setLogs(prev => [entry, ...prev]);

    if (result.type === 'Animal') {
      setAlarmOn(true);
      setLightsOn(true);
      playBeep();
      pushToast('danger', '🚨 Intruder Alert!', `${result.emoji} ${result.animal} detected — Alarm & Lights activated`);
    } else if (result.type === 'Human') {
      setLightsOn(true);
      pushToast('warning', '🧑 Human Detected', 'Lights activated — Farmer alerted');
    } else {
      setAlarmOn(false);
      setLightsOn(false);
      pushToast('success', '✅ Area Clear', 'No threats detected');
    }

    return entry;
  }, []);

  const clearAlerts = useCallback(() => {
    setAlarmOn(false);
    setLightsOn(false);
  }, []);

  const clearLogs = useCallback(() => {
    setLogs([]);
    setAlarmOn(false);
    setLightsOn(false);
    localStorage.removeItem(STORAGE_KEY);
  }, []);

  const pushToast = (type, title, msg) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, type, title, msg }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 4500);
  };

  return (
    <DetectionContext.Provider value={{ logs, alarmOn, lightsOn, battery, toasts, addDetection, clearAlerts, clearLogs }}>
      {children}
      {/* Toast overlay */}
      {toasts.length > 0 && (
        <div className="toast-overlay">
          {toasts.map(t => (
            <div key={t.id} className={`toast ${t.type === 'danger' ? 'toast-danger' : ''}`}>
              <div className="toast-icon">{t.type === 'danger' ? '🚨' : t.type === 'warning' ? '⚠️' : '✅'}</div>
              <div className="toast-body">
                <div className="toast-title">{t.title}</div>
                <div className="toast-msg">{t.msg}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </DetectionContext.Provider>
  );
}

export function useDetection() {
  const ctx = useContext(DetectionContext);
  if (!ctx) throw new Error('useDetection must be used within DetectionProvider');
  return ctx;
}

/** Play a short beep using Web Audio API */
function playBeep() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const onBeep = (freq, start, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.frequency.value = freq;
      osc.type = 'square';
      gain.gain.setValueAtTime(0.18, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + duration);
    };
    onBeep(880, 0,    0.15);
    onBeep(660, 0.2,  0.15);
    onBeep(880, 0.4,  0.15);
    onBeep(440, 0.65, 0.3);
  } catch { /* silence */ }
}
