import { useState } from 'react'
import { ArrowRight, Building2, Mail, UserCircle2, Lock, AlertCircle } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Field, Input } from '@/components/ui/input'

export function RegisterPage({ onRegister }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ fullName: '', email: '', company: '', role: 'Procurement Manager', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (!form.fullName || !form.email || !form.company || !form.password) {
      setError('Please fill in all required fields.')
      return
    }
    if (form.password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }
    setError('')
    setLoading(true)
    try {
      const [firstName, ...rest] = form.fullName.trim().split(' ')
      await onRegister?.({
        firstName,
        lastName: rest.join(' ') || 'User',
        email: form.email,
        organizationName: form.company,
        role: form.role || 'ADMIN',
        password: form.password,
      })
      navigate('/dashboard')
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed. Please try again.')
    } finally {
      setLoading(false)
    }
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
            {error && (
              <div className="md:col-span-2 flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                <AlertCircle className="h-4 w-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <Field label="Full name" required className="md:col-span-2">
              <div className="relative">
                <UserCircle2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" placeholder="Alex Morgan" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} disabled={loading} />
              </div>
            </Field>
            <Field label="Work email" required className="md:col-span-2">
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" type="email" placeholder="alex@company.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} disabled={loading} />
              </div>
            </Field>
            <Field label="Company" required>
              <div className="relative">
                <Building2 className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" placeholder="Acme Supply" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} disabled={loading} />
              </div>
            </Field>
            <Field label="Role" required>
              <Input placeholder="Procurement Manager" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} disabled={loading} />
            </Field>
            <Field label="Password" required className="md:col-span-2">
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" type="password" placeholder="Min. 8 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} disabled={loading} />
              </div>
            </Field>
            <div className="md:col-span-2 flex items-center justify-between text-sm">
              <Link to="/login" className="text-muted-foreground hover:text-foreground">Already have an account?</Link>
              <Button type="submit" disabled={loading}>
                {loading ? 'Creating…' : (<>Create account <ArrowRight className="h-4 w-4" /></>)}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
