import React from "react";

export default function OptimizeForm({ payload, onChange, onSubmit }) {
  if (!payload) return "Loading...";

  const update = (k, v) => {
    const p = structuredClone(payload);
    k.split(".").reduce((o, key, i, arr) =>
      i === arr.length - 1 ? (o[key] = v) : o[key], p);
    onChange(p);
  };

  return (
    <form className="ev-form" onSubmit={(e) => (e.preventDefault(), onSubmit(payload))}>
      <h3 className="ev-sub">⚙️ Optimize Grid</h3>

      {[
        ["Hours", "hours"],
        ["Storage Capacity (MWh)", "storage.capacity_mwh"],
        ["Max Charge (MW)", "storage.max_charge_mw"],
        ["Max Discharge (MW)", "storage.max_discharge_mw"],
      ].map(([l, key], i) => (
        <div className="ev-field" key={i}>
          <label>{l}</label>
          <input className="ev-input"
            type="number"
            value={key.split(".").reduce((o, k) => o[k], payload)}
            onChange={(e) => update(key, Number(e.target.value))}
          />
        </div>
      ))}

      <button className="ev-btn">Run Optimization</button>
    </form>
  );
}
