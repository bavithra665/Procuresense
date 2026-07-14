import { ArrowLeft, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Field, Input } from '@/components/ui/input'

export function ForgotPasswordPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top_left,_rgba(23,191,183,0.16),_transparent_28%),linear-gradient(180deg,#f8fbfc_0%,#ffffff_100%)] px-4 py-12">
      <Card className="w-full max-w-md border-border/80 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.35)]">
        <CardHeader className="space-y-2">
          <Link to="/login" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Back to login
          </Link>
          <CardTitle>Reset your password</CardTitle>
          <CardDescription>Enter your email and we will send a secure reset link.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Field label="Work email" required>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input className="pl-9" placeholder="alex@company.com" />
            </div>
          </Field>
          <Button className="w-full" size="lg">Send reset link</Button>
        </CardContent>
      </Card>
    </div>
  )
}
