import React, { useEffect, useState } from "react";
import OptimizeForm from "./OptimizeForm";
import ScenarioForm from "./ScenarioForm";
import Results from "./Results";
import "./grid.css";

const API = import.meta.env.VITE_API_URL;

export default function GridOptimizer() {
  const [payload, setPayload] = useState(null);
  const [results, setResults] = useState(null);
  const [alerts, setAlerts] = useState([]);

  async function fetchSample() {
    const res = await fetch(`${API}/sample-data`);
    setPayload(await res.json());
  }

  async function runOptimize(data) {
    setPayload(data);
    const r = await fetch(`${API}/optimize`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setResults(await r.json());
  }

  async function runScenario(s) {
    if (!payload) return alert("Run base optimization first");
    const r = await fetch(`${API}/scenario`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ payload, scenario: s }),
    });
    setResults(await r.json());
  }

  async function loadAlerts() {
    const r = await fetch(`${API}/alerts`);
    const j = await r.json();
    setAlerts(j.alerts || []);
  }

  useEffect(() => {
    fetchSample();
    const timer = setInterval(loadAlerts, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="ev-container">

      {alerts.length > 0 && (
        <div className="ev-alert-box neon-glow slide-fade">
          {alerts.map((a, i) => (
            <div key={i} className="ev-alert-item neon-text">⚠️ <b>{a.type}</b> — {a.message}</div>
          ))}
        </div>
      )}

      <h2 className="ev-title neon-text">⚡ Grid & Microgrid Optimization</h2>
      <p className="ev-sub">AI-powered smart grid • Battery scheduling • Scenario planning</p>

      <div className="ev-layout-row">
        <div className="ev-left-panel">
          <div className="ev-card slide-fade"><OptimizeForm payload={payload} onChange={setPayload} onSubmit={runOptimize} /></div>
          <div className="ev-card slide-fade delay-1"><ScenarioForm onSubmit={runScenario} /></div>
        </div>
        <div className="ev-right-panel slide-fade delay-2">
          <div className="ev-card ev-results-card"><Results results={results} /></div>
        </div>
      </div>
    </div>
  );
}
