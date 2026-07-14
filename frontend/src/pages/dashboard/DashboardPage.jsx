import { ArrowUpRight, Briefcase, DollarSign, ShieldAlert, TrendingUp, Truck } from 'lucide-react'
import { PageHeader } from '@/components/shared/PageHeader'
import { StatCard, StatGrid } from '@/components/shared/StatCard'
import { SectionCard } from '@/components/shared/SectionCard'
import { MetricPill } from '@/components/shared/MetricPill'
import { Button } from '@/components/ui/button'
import { useProcurementData } from '@/hooks/useProcurementData'

const activity = [
  { name: 'Supplier review', detail: 'Acme Components needs attention', time: '12 min ago' },
  { name: 'Delivery alert', detail: 'Northwind Logistics predicted delay', time: '45 min ago' },
  { name: 'Recommendation', detail: 'Switch to backup supplier for Q3 orders', time: '1 hr ago' },
]

export function DashboardPage() {
  const { analytics, suppliers, recommendations, loading } = useProcurementData()

  const overviewMetrics = [
    { label: 'Spend variance', value: '+12.4%', tone: 'success' },
    { label: 'At-risk suppliers', value: String(analytics?.highRisk || 0), tone: 'warning' },
    { label: 'Delivery confidence', value: `${Math.round(analytics?.onTimeDelivery || 91)}%`, tone: 'success' },
  ]

  const spend = analytics?.totalSpend ? `$${(analytics.totalSpend / 1000).toFixed(1)}K` : '$0'
  const supplierCount = analytics?.supplierCount ?? suppliers.length

  return (
    <div className="space-y-6">
      <PageHeader
        title="Procurement command center"
        subtitle="A strategic overview of spend, supplier risk, and AI-driven recommendations."
        actions={<Button size="sm">Generate report</Button>}
      />

      <StatGrid cols={4}>
        <StatCard title="Total spend" value={loading ? '—' : spend} change={12} changeLabel="vs last quarter" icon={DollarSign} />
        <StatCard title="Active suppliers" value={loading ? '—' : String(supplierCount)} change={6} changeLabel="healthy" icon={Briefcase} />
        <StatCard title="High risk" value={loading ? '—' : String(analytics?.highRisk || 0)} change={-3} changeLabel="improved" icon={ShieldAlert} />
        <StatCard title="On-time delivery" value={loading ? '—' : `${Math.round(analytics?.onTimeDelivery || 91)}%`} change={4} changeLabel="this month" icon={Truck} />
      </StatGrid>

      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard title="Portfolio performance" subtitle="Spend trend and risk posture across the last 90 days">
          <div className="grid gap-4 lg:grid-cols-[1fr_220px]">
            <div className="rounded-2xl border border-dashed border-border bg-slate-50 p-8">
              <div className="flex h-full min-h-[220px] items-center justify-center rounded-2xl border border-border/70 bg-white/70 text-center text-sm text-muted-foreground">
                Interactive performance chart placeholder
              </div>
            </div>
            <div className="space-y-3">
              {overviewMetrics.map((metric) => (
                <MetricPill key={metric.label} {...metric} />
              ))}
              <div className="rounded-2xl border border-primary/20 bg-primary/5 p-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <TrendingUp className="h-4 w-4" /> Forecast outlook
                </div>
                <p className="mt-2 text-sm text-muted-foreground">Delivery confidence remains strong for the next 3 weeks with one notable supplier watchlist.</p>
              </div>
            </div>
          </div>
        </SectionCard>

        <SectionCard title="Recommended actions" subtitle="AI-suggested next moves for your team">
          <div className="space-y-3">
            {recommendations.slice(0, 3).map((item, index) => (
              <div key={item.title || item.name || index} className="flex items-start justify-between gap-3 rounded-2xl border border-border bg-muted/40 px-4 py-4">
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.title || item.name || 'Recommendation'}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{item.message || item.detail || 'Action available for your team.'}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{item.priority || 'Now'}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  )
}
