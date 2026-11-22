import React from "react"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  ReferenceLine,
} from "recharts"
import { Info } from "lucide-react"

export function ShapWaterfall({ explanations = [] }) {
  if (!explanations || explanations.length === 0) {
    return (
      <div className="p-6 text-center text-xs text-[var(--color-text-secondary)] border border-[var(--color-border)] rounded-xl bg-[var(--color-surface)]">
        No SHAP attribution values generated for this match.
      </div>
    )
  }

  // Format data for Recharts horizontal diverging bar chart
  const data = explanations.map((item) => ({
    name: item.display_name || item.feature_name,
    shap: Number(item.shap_value.toFixed(3)),
    impact: item.impact || `${item.shap_value > 0 ? "+" : ""}${(item.shap_value * 100).toFixed(1)}%`,
    description: item.description,
    isPositive: item.shap_value >= 0,
  }))

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const d = payload[0].payload
      return (
        <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-lg max-w-xs text-xs space-y-1 z-50">
          <div className="flex items-center justify-between font-bold text-[var(--color-text-primary)]">
            <span>{d.name}</span>
            <span className={d.isPositive ? "text-[var(--color-success)]" : "text-[var(--color-error)]"}>{d.impact}</span>
          </div>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">{d.description}</p>
          <div className="text-[10px] text-[var(--color-text-muted)] font-mono pt-1">SHAP value: {d.shap}</div>
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-[var(--color-text-secondary)]">
        <span className="flex items-center gap-1.5 font-medium text-[var(--color-text-primary)]">
          <Info className="h-3.5 w-3.5 text-[var(--color-primary)]" />
          TreeSHAP Local Feature Attribution
        </span>
        <div className="flex items-center gap-3 text-[11px]">
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[var(--color-success)]" /> Positive Fit Drivers
          </span>
          <span className="flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-[var(--color-error)]" /> Missing Requirement Penalties
          </span>
        </div>
      </div>

      <div className="h-64 w-full bg-[var(--color-surface)] rounded-xl p-2 border border-[var(--color-border)]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            layout="vertical"
            margin={{ top: 10, right: 30, left: 100, bottom: 5 }}
          >
            <XAxis
              type="number"
              domain={["auto", "auto"]}
              tick={{ fill: "var(--color-text-secondary)", fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: "var(--color-border)" }}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: "var(--color-text-primary)", fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: "var(--color-border)" }}
              width={100}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine x={0} stroke="var(--color-border)" strokeDasharray="3 3" />
            <Bar dataKey="shap" radius={[4, 4, 4, 4]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.isPositive ? "var(--color-success)" : "var(--color-error)"}
                  fillOpacity={0.85}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Plain English explanation summary list */}
      <div className="space-y-2 pt-1">
        {explanations.map((exp, idx) => (
          <div
            key={idx}
            className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-xs"
          >
            <span
              className={`font-mono font-bold px-1.5 py-0.5 rounded text-[10px] shrink-0 mt-0.5 ${
                exp.shap_value >= 0
                  ? "bg-[var(--color-surface)] text-[var(--color-success)] border border-[var(--color-border)]"
                  : "bg-[var(--color-surface)] text-[var(--color-error)] border border-[var(--color-border)]"
              }`}
            >
              {exp.impact || (exp.shap_value >= 0 ? `+${(exp.shap_value * 100).toFixed(1)}%` : `${(exp.shap_value * 100).toFixed(1)}%`)}
            </span>
            <div className="space-y-0.5">
              <span className="font-semibold text-[var(--color-text-primary)]">{exp.display_name}: </span>
              <span className="text-[var(--color-text-secondary)]">{exp.description}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ShapWaterfall
