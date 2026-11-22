import React from "react"
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts"
import { DollarSign, Building, TrendingUp, Info } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { formatCurrency } from "@/lib/utils"

export function SalaryChart({ salaryBand, topPayingCompanies = [], narrative }) {
  if (!salaryBand || !salaryBand.median_annual) {
    return (
      <div className="p-8 text-center text-xs text-[var(--color-text-secondary)] border border-[var(--color-border)] rounded-xl bg-[var(--color-surface)]">
        No salary compensation data available for this query.
      </div>
    )
  }

  // Distribution percentiles data
  const percentileData = [
    { label: "Min Floor", value: salaryBand.min_annual, color: "var(--color-border)" },
    { label: "25th Pct", value: salaryBand.p25_annual, color: "var(--color-surface-secondary)" },
    { label: "Median (50th)", value: salaryBand.median_annual, color: "var(--color-primary)" },
    { label: "75th Pct", value: salaryBand.p75_annual, color: "var(--color-azure)" },
    { label: "Top Ceiling", value: salaryBand.max_annual, color: "var(--color-navy)" },
  ]

  // Top paying companies bar chart
  const companyData = topPayingCompanies.slice(0, 5).map((comp) => ({
    name: comp.company_name,
    salary: comp.median_salary || 0,
    count: comp.posting_count,
  }))

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] shadow-lg text-xs space-y-1">
          <div className="font-bold text-[var(--color-text-primary)]">{data.label || data.name}</div>
          <div className="text-[var(--color-text-primary)] font-mono font-semibold">
            {formatCurrency(data.value || data.salary)} / yr
          </div>
          {data.count && (
            <div className="text-[10px] text-[var(--color-text-secondary)]">Postings analyzed: {data.count}</div>
          )}
        </div>
      )
    }
    return null
  }

  return (
    <div className="space-y-6">
      {/* 5-Number Summary Percentile Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
        <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-center">
          <span className="text-[11px] text-[var(--color-text-secondary)] block font-medium">Minimum Floor</span>
          <span className="text-base font-bold text-[var(--color-text-secondary)] font-mono">
            {formatCurrency(salaryBand.min_annual)}
          </span>
        </div>
        <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-center">
          <span className="text-[11px] text-[var(--color-text-secondary)] block font-medium">25th Percentile</span>
          <span className="text-base font-bold text-[var(--color-text-primary)] font-mono">
            {formatCurrency(salaryBand.p25_annual)}
          </span>
        </div>
        <div className="p-3.5 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-center shadow-sm">
          <span className="text-[11px] text-[var(--color-text-secondary)] block font-semibold">Median Market</span>
          <span className="text-lg font-bold text-[var(--color-text-primary)] font-mono">
            {formatCurrency(salaryBand.median_annual)}
          </span>
        </div>
        <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-center">
          <span className="text-[11px] text-[var(--color-text-secondary)] block font-medium">75th Percentile</span>
          <span className="text-base font-bold text-[var(--color-text-primary)] font-mono">
            {formatCurrency(salaryBand.p75_annual)}
          </span>
        </div>
        <div className="p-3.5 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] text-center">
          <span className="text-[11px] text-[var(--color-text-secondary)] block font-medium">Top Ceiling</span>
          <span className="text-base font-bold text-[var(--color-success)] font-mono">
            {formatCurrency(salaryBand.max_annual)}
          </span>
        </div>
      </div>

      {/* Percentiles Bar Chart */}
      <Card className="border-[var(--color-border)] bg-[var(--color-surface)]">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2 text-[var(--color-text-primary)]">
              <DollarSign className="h-4 w-4 text-[var(--color-primary)]" />
              Annual Compensation Benchmark Spectrum
            </CardTitle>
            <span className="text-xs font-mono text-[var(--color-text-secondary)]">
              Sample: {salaryBand.sample_size || 0} postings
            </span>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={percentileData} margin={{ top: 10, right: 20, left: 20, bottom: 20 }}>
                <XAxis
                  dataKey="label"
                  tick={{ fill: "var(--color-text-secondary)", fontSize: 11 }}
                  tickLine={false}
                  axisLine={{ stroke: "var(--color-border)" }}
                />
                <YAxis
                  tick={{ fill: "var(--color-text-secondary)", fontSize: 11 }}
                  tickFormatter={(val) => val >= 100000 ? `₹${(val / 100000).toFixed(0)}L` : `₹${val}`}
                  tickLine={false}
                  axisLine={{ stroke: "var(--color-border)" }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                  {percentileData.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Top Paying Employers */}
      {companyData.length > 0 && (
        <Card className="border-[var(--color-border)] bg-[var(--color-surface)]">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2 text-[var(--color-text-primary)]">
              <Building className="h-4 w-4 text-[var(--color-primary)]" />
              Top Paying Hiring Organizations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {companyData.map((comp, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] flex items-center justify-between"
                >
                  <div className="min-w-0">
                    <span className="text-sm font-semibold text-[var(--color-text-primary)] block truncate">
                      {comp.name}
                    </span>
                    <span className="text-xs text-[var(--color-text-secondary)] font-mono">
                      {comp.count} postings
                    </span>
                  </div>
                  <span className="text-sm font-mono font-bold text-[var(--color-success)] shrink-0 ml-2">
                    {formatCurrency(comp.salary)}
                  </span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Narrative block */}
      {narrative && (
        <div className="p-4 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-xs text-[var(--color-text-primary)] leading-relaxed space-y-1">
          <div className="flex items-center gap-1.5 font-semibold text-[var(--color-text-primary)]">
            <Info className="h-3.5 w-3.5 text-[var(--color-primary)]" />
            <span>Market Intelligence Summary:</span>
          </div>
          <p>{narrative}</p>
        </div>
      )}
    </div>
  )
}
