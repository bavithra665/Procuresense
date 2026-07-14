import { ArrowRight, BarChart3, ShieldCheck, Sparkles, TrendingUp, Users } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    title: 'Supplier intelligence',
    description: 'Track supplier health, risk, and spend in a single command center.',
    icon: Users,
  },
  {
    title: 'Predictive insights',
    description: 'Forecast delivery delays and identify risk before it impacts operations.',
    icon: TrendingUp,
  },
  {
    title: 'Executive-ready analytics',
    description: 'Turn procurement data into elegant dashboards and reports.',
    icon: BarChart3,
  },
]

export function LandingPage() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(23,191,183,0.16),_transparent_32%),linear-gradient(180deg,#f8fbfc_0%,#ffffff_100%)] text-foreground">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-semibold">P</div>
          <div>
            <p className="text-base font-semibold">ProcureSense AI</p>
            <p className="text-xs text-muted-foreground">Procurement intelligence platform</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/login">
            <Button variant="ghost">Login</Button>
          </Link>
          <Link to="/register">
            <Button>Get started</Button>
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-7xl flex-col gap-16 px-6 pb-20 lg:px-8">
        <section className="grid items-center gap-10 rounded-[32px] border border-border bg-white/80 p-8 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.4)] backdrop-blur md:grid-cols-[1.1fr_0.9fr] md:p-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" /> AI-powered procurement operations
            </div>
            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
                Make supplier decisions with clarity, speed, and confidence.
              </h1>
              <p className="max-w-2xl text-lg text-muted-foreground">
                ProcureSense AI gives procurement teams a real-time view of supplier risk, spend, and delivery performance through a polished enterprise experience.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/register">
                <Button size="lg">Start free</Button>
              </Link>
              <Link to="/dashboard">
                <Button variant="outline" size="lg">View demo</Button>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-slate-950 p-6 text-white shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">Executive command center</p>
                <p className="text-xl font-semibold">Supplier risk overview</p>
              </div>
              <div className="rounded-full bg-emerald-500/20 px-3 py-1 text-sm text-emerald-300">Healthy</div>
            </div>
            <div className="grid gap-3">
              {[
                ['Spend variance', '+12.4%'],
                ['At-risk suppliers', '8'],
                ['Delivery confidence', '91%'],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                  <span className="text-sm text-slate-300">{label}</span>
                  <span className="font-semibold">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="grid gap-6 md:grid-cols-3">
          {features.map(({ title, description, icon: Icon }) => (
            <Card key={title} className="border-border/80 bg-white/80">
              <CardHeader>
                <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <CardTitle>{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{description}</p>
              </CardContent>
            </Card>
          ))}
        </section>

        <section className="rounded-[32px] border border-border bg-white p-8 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.25)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Trusted by modern procurement teams</p>
              <h2 className="text-2xl font-semibold">From supplier onboarding to executive reporting, everything is connected.</h2>
            </div>
            <div className="flex items-center gap-3 rounded-full border border-border px-4 py-2 text-sm text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-primary" /> Secure, compliant, and scalable
            </div>
          </div>
        </section>
      </main>
    </div>
  )
}
