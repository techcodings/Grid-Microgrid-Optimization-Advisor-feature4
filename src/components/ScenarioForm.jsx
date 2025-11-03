import React, { useState } from "react";

export default function ScenarioForm({ onSubmit }) {
  const [s, set] = useState({
    ev_multiplier: 1.2, solar_multiplier: 1, wind_multiplier: 1, price_multiplier: 1
  });

  return (
    <form className="ev-form" onSubmit={(e) => (e.preventDefault(), onSubmit(s))}>
      <h3 className="ev-sub">🔁 Scenario Simulation</h3>

      {Object.keys(s).map((k) => (
        <div className="ev-field" key={k}>
          <label>{k.replace(/_/g," ").toUpperCase()}</label>
          <input className="ev-input" type="number" step="0.1"
            value={s[k]} onChange={(e) => set({ ...s, [k]: Number(e.target.value) })}
          />
        </div>
      ))}

      <button className="ev-btn">Run Scenario</button>
    </form>
  );
}
