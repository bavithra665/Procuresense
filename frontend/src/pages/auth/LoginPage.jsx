import { useState } from 'react'
import { ArrowRight, Mail, Lock } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Field, Input } from '@/components/ui/input'

export function LoginPage({ onSubmit }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit?.({
      email: form.email,
      password: form.password,
      firstName: 'Alex',
      lastName: 'Morgan',
      organizationName: 'Acme Supply',
      role: 'ADMIN',
    })
    navigate('/dashboard')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(23,191,183,0.16),_transparent_28%),linear-gradient(180deg,#f8fbfc_0%,#ffffff_100%)] px-4 py-12">
      <Card className="w-full max-w-md border-border/80 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.35)]">
        <CardHeader className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white font-semibold">P</div>
            <div>
              <CardTitle>Welcome back</CardTitle>
              <CardDescription>Sign in to your ProcureSense AI workspace.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <Field label="Work email" required>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" placeholder="alex@acme.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </Field>
            <Field label="Password" required>
              <div className="relative">
                <Lock className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" type="password" placeholder="Enter your password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
            </Field>
            <div className="flex items-center justify-between text-sm">
              <Link to="/forgot-password" className="text-primary hover:underline">Forgot password?</Link>
              <Link to="/register" className="text-muted-foreground hover:text-foreground">Create account</Link>
            </div>
            <Button className="w-full" size="lg" type="submit">
              Sign in <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
