import { useState } from 'react'
import { ArrowRight, Building2, Mail, UserCircle2, Lock } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Field, Input } from '@/components/ui/input'

export function RegisterPage({ onSubmit }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '', company: '', role: 'Procurement Manager', password: '' })

  const handleSubmit = (event) => {
    event.preventDefault()
    const [firstName, ...rest] = form.fullName.split(' ')
    onSubmit?.({
      firstName,
      lastName: rest.join(' ') || 'User',
      email: form.email,
      organizationName: form.company,
      role: form.role || 'ADMIN',
      password: form.password,
    })
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(23,191,183,0.16),_transparent_28%),linear-gradient(180deg,#f8fbfc_0%,#ffffff_100%)] px-4 py-12">
      <Card className="w-full max-w-lg border-border/80 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.35)]">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-semibold">P</div>
            <div>
              <CardTitle>Create your workspace</CardTitle>
              <CardDescription>Set up your organization and start using ProcureSense AI.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-2">
            <Field label="Full name" required className="md:col-span-2">
              <div className="relative">
                <UserCircle2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" placeholder="Alex Morgan" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} />
              </div>
            </Field>
            <Field label="Work email" required className="md:col-span-2">
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" placeholder="alex@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </Field>
            <Field label="Company" required>
              <div className="relative">
                <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" placeholder="Acme Supply" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
              </div>
            </Field>
            <Field label="Role" required>
              <Input placeholder="Procurement Manager" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />
            </Field>
            <Field label="Password" required className="md:col-span-2">
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" type="password" placeholder="Create a strong password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
            </Field>
            <div className="md:col-span-2 flex items-center justify-between text-sm">
              <Link to="/login" className="text-muted-foreground hover:text-foreground">Already have an account?</Link>
              <Button type="submit">
                Create account <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
