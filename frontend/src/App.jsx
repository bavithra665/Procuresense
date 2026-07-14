import { useMemo, useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AppShell } from '@/components/layout/AppShell'
import { SettingsPage } from '@/pages/settings/SettingsPage'
import { LandingPage } from '@/pages/landing/LandingPage'
import { LoginPage } from '@/pages/auth/LoginPage'
import { RegisterPage } from '@/pages/auth/RegisterPage'
import { ForgotPasswordPage } from '@/pages/auth/ForgotPasswordPage'
import { DashboardPage } from '@/pages/dashboard/DashboardPage'
import { SuppliersPage } from '@/pages/suppliers/SuppliersPage'
import { AnalyticsPage } from '@/pages/analytics/AnalyticsPage'
import { ReportsPage } from '@/pages/reports/ReportsPage'
import { AIInsightsPage } from '@/pages/ai/AIInsightsPage'
import { NotificationsPage } from '@/pages/notifications/NotificationsPage'
import { clearSession, createDemoUser, readSession, saveSession } from '@/utils/auth'
import { ProcurementWorkspacePage } from '@/pages/procurement/ProcurementWorkspacePage'
import { ContractsWorkspacePage } from '@/pages/contracts/ContractsWorkspacePage'
import { HelpCenterPage } from '@/pages/help/HelpCenterPage'

export default function App() {
  const [user, setUser] = useState(() => readSession())
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(true)
  }, [])

  const handleLogin = (form) => {
    const nextUser = createDemoUser({
      firstName: form.firstName || 'Alex',
      lastName: form.lastName || 'Morgan',
      email: form.email,
      organizationName: form.organizationName || 'Acme Supply',
      role: form.role || 'ADMIN',
    })
    saveSession(nextUser, 'demo-token')
    setUser(nextUser)
  }

  const handleLogout = () => {
    clearSession()
    setUser(null)
  }

  const shellUser = useMemo(() => user || createDemoUser(), [user])

  if (!ready) return null

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={user ? <Navigate to="/dashboard" replace /> : <LandingPage />} />
        <Route path="/login" element={user ? <Navigate to="/dashboard" replace /> : <LoginPage onSubmit={handleLogin} />} />
        <Route path="/register" element={user ? <Navigate to="/dashboard" replace /> : <RegisterPage onSubmit={handleLogin} />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />

        <Route element={<AppShell user={shellUser} onLogout={handleLogout} />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/suppliers/*" element={<SuppliersPage />} />
          <Route path="/procurement/*" element={<ProcurementWorkspacePage />} />
          <Route path="/contracts/*" element={<ContractsWorkspacePage />} />
          <Route path="/analytics" element={<AnalyticsPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/ai-insights" element={<AIInsightsPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/settings/*" element={<SettingsPage />} />
          <Route path="/help" element={<HelpCenterPage />} />
        </Route>

        <Route path="*" element={<Navigate to={user ? '/dashboard' : '/'} replace />} />
      </Routes>
    </BrowserRouter>
  )
}
