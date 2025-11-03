import React from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar
} from 'recharts'
import { BarChart3, Battery } from 'lucide-react'

export default function Results({ results }) {
  if (!results) return <div className="ev-empty neon-text">Run optimization to see results</div>

  const battery = results.schedule.battery;
  const net = results.schedule.load_balancing;
  const merged = battery.map((b, i) => ({
    hour: b.hour,
    charge: b.charge_mw,
    discharge: b.discharge_mw,
    soc: b.soc_mwh,
    net: net[i]?.net_after_storage_mw || 0
  }));

  return (
    <div className="ev-column-gap">

      {/* SUMMARY */}
      <div className="ev-card slide-fade">
        <h3 className="ev-section-title"><BarChart3 size={18}/> Summary</h3>
        <ul className="ev-list neon-list">
          <li>Grid Stress Index: <b>{results.summary.grid_stress_index}</b></li>
          <li>Peak Deficit: <b>{results.summary.peak_deficit_mw} MW</b></li>
          <li>Minimum Deficit: <b>{results.summary.min_deficit_mw} MW</b></li>
          <li>Avg Price: <b>${results.summary.avg_price}</b></li>
        </ul>
      </div>

      {/* BATTERY BAR CHART */}
      <div className="ev-card slide-fade delay-1">
        <h3 className="ev-section-title"><Battery size={18}/> Battery Schedule</h3>

        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={merged}>
            <CartesianGrid stroke="rgba(200,255,70,0.2)" strokeDasharray="4 3" />

            <XAxis dataKey="hour" stroke="#d6ff66" tick={{ fill:"#d6ff66", fontSize:12 }} />
            <YAxis stroke="#d6ff66" tick={{ fill:"#d6ff66", fontSize:12 }} />

            <Tooltip contentStyle={{ background:"rgba(10,20,10,.9)", border:"1px solid #baff3a", color:"#fff", borderRadius:8 }} />
            <Legend wrapperStyle={{ color:"#baff3a", fontSize:13 }} />

            <Bar dataKey="charge" name="Charge (MW)" fill="#ffffff" radius={[4,4,0,0]} animationDuration={1200}/>
            <Bar dataKey="discharge" name="Discharge (MW)" fill="#8aff47" radius={[4,4,0,0]} animationDuration={1500}/>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* SOC & NET LINE CHART */}
      <div className="ev-card slide-fade delay-2">
        <h3 className="ev-section-title"><Battery size={18}/> SOC & Net</h3>

        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={merged}>
            <CartesianGrid stroke="rgba(200,255,70,0.2)" strokeDasharray="4 3"/>
            <XAxis dataKey="hour" stroke="#d6ff66" tick={{ fill:"#d6ff66", fontSize:12 }} />
            <YAxis stroke="#d6ff66" tick={{ fill:"#d6ff66", fontSize:12 }} />
            <Tooltip contentStyle={{ background:"rgba(5,15,5,.9)", border:"1px solid #baff3a", color:"#fff", borderRadius:8 }} />
            <Legend wrapperStyle={{ color:"#baff3a", fontSize:13 }} />

            <Line type="monotone" dataKey="soc" stroke="#d8ff39" strokeWidth={2.5}
              dot={{ stroke:"#d8ff39", fill:"#122e00", r:5 }} activeDot={{ r:7 }} />

            <Line type="monotone" dataKey="net" stroke="#7bff55" strokeWidth={2} strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </div>

    </div>
  )
}
