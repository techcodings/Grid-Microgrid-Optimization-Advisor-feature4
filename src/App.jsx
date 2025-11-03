import React, { useEffect, useState } from "react";
import OptimizeForm from "./components/OptimizeForm";
import Results from "./components/Results";
import ScenarioForm from "./components/ScenarioForm";
import Alerts from "./components/Alerts";
import "./components/grid.css"; // ✅ NEW CSS FILE

const API = import.meta.env.VITE_API_URL || "https://chic-comfort-production-575e.up.railway.app";

export default function GridOptimizer() {
  const [results, setResults] = useState(null);
  const [payload, setPayload] = useState(null);
  const [alerts, setAlerts] = useState([]);

  const runOptimize = async (data) => {
    setPayload(data);
    const res = await fetch(`${API}/optimize`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    setResults(await res.json());
  };

  const runScenario = async (scenario) => {
    if (!payload) return alert("Run base optimization first.");
    const res = await fetch(`${API}/scenario`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ payload, scenario }),
    });
    setResults(await res.json());
  };

  const loadSample = async () => {
    const res = await fetch(`${API}/sample-data`);
    setPayload(await res.json());
  };

  const refreshAlerts = async () => {
    const res = await fetch(`${API}/alerts`);
    const json = await res.json();
    setAlerts(json.alerts || []);
  };

  useEffect(() => {
    loadSample();
    const id = setInterval(refreshAlerts, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="ev-container">
      <h1 className="ev-title">⚡ Grid & Microgrid Optimization Advisor</h1>
      <p className="ev-sub">Smart load balancing • Battery scheduling • Scenario simulation</p>

      <div className="ev-grid">
        <div>
          <OptimizeForm payload={payload} onChange={setPayload} onSubmit={runOptimize} />
          <ScenarioForm onSubmit={runScenario} />
          <Alerts alerts={alerts} />
        </div>
        <div>
          <Results results={results} />
        </div>
      </div>
    </div>
  );
}
