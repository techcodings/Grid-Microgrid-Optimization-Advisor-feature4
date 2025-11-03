import React from 'react'
import { AlertTriangle } from "lucide-react";

export default function Alerts({ alerts }) {
  return (
    <div className="ev-card">
      <h3 className="ev-section-title">
        <AlertTriangle size={18}/> Alerts
      </h3>

      {alerts?.length ? (
        alerts.map((a, i) => (
          <div key={i} className="ev-alert">
            <b>{a.type}</b> — {a.message}
          </div>
        ))
      ) : (
        <div className="ev-empty">No alerts yet</div>
      )}
    </div>
  );
}
