import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { getSubscriptionStatus } from '@/lib/stripe/subscription'
import { plans } from '@/lib/stripe/plans'
import Sidebar from './Sidebar'
import ThemeToggle from './ThemeToggle'
import ProfileMenu from './ProfileMenu'
import Link from 'next/link'
import {
  TrendingUp,
  Users,
  DollarSign,
  Activity,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react'

export default async function DashboardPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect('/login')
  }

  const subscription = await getSubscriptionStatus(user.email!)
  const currentPlan = subscription.active
    ? plans.find((p) => p.priceId === subscription.plan)
    : null

  const stats = [
    { label: 'Ingresos', value: '$1,240', icon: DollarSign, change: '+12%' },
    { label: 'Usuarios', value: '320', icon: Users, change: '+8%' },
    { label: 'Actividad', value: '89%', icon: Activity, change: '+3%' },
    { label: 'Crecimiento', value: '24%', icon: TrendingUp, change: '+5%' },
  ]

  return (
    <div className="flex min-h-screen bg-neutral-100 dark:bg-neutral-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-6 md:px-8">
          <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 ml-12 md:ml-0">
            Dashboard
          </h1>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <ProfileMenu email={user.email!} />
          </div>
        </header>
        <main className="flex-1 p-6 md:p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
              ¡Bienvenido de nuevo! 👋
            </h2>
            <p className="text-neutral-500 dark:text-neutral-400 mt-1">
              {user.email}
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-lg bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
                  </div>
                  <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    {stat.change}
                  </span>
                </div>
                <p className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  {stat.value}
                </p>
                <p className="text-sm text-neutral-500 dark:text-neutral-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
          <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6">
            <h3 className="text-lg font-bold text-neutral-900 dark:text-neutral-100 mb-4">
              Tu suscripción
            </h3>
            {subscription.active ? (
              <div className="flex items-center justify-between p-5 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-8 h-8 text-neutral-700 dark:text-neutral-300" />
                  <div>
                    <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                      Plan {currentPlan?.name || 'Activo'}
                    </p>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm">
                      Tu suscripción está activa
                    </p>
                  </div>
                </div>
                <span className="text-2xl font-bold text-neutral-900 dark:text-neutral-100">
                  ${currentPlan?.price || '—'}
                  <span className="text-sm font-normal text-neutral-500">
                    /mes
                  </span>
                </span>
              </div>
            ) : (
              <div className="flex items-center justify-between p-5 bg-neutral-50 dark:bg-neutral-800/50 rounded-lg border border-neutral-200 dark:border-neutral-700">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-8 h-8 text-neutral-500 dark:text-neutral-400" />
                  <div>
                    <p className="font-semibold text-neutral-900 dark:text-neutral-100">
                      Sin suscripción activa
                    </p>
                    <p className="text-neutral-500 dark:text-neutral-400 text-sm">
                      Suscríbete para desbloquear todo
                    </p>
                  </div>
                </div>
                <Link
                  href="/pricing"
                  className="px-5 py-2 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 rounded-lg hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
                >
                  Ver planes
                </Link>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}