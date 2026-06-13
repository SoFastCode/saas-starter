import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { getSubscriptionStatus } from '@/lib/stripe/subscription'
import { plans } from '@/lib/stripe/plans'
import Sidebar from '../Sidebar'
import ThemeToggle from '../ThemeToggle'
import ProfileMenu from '../ProfileMenu'
import Link from 'next/link'
import { Mail, Shield, CreditCard } from 'lucide-react'

export default async function SettingsPage() {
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

  return (
    <div className="flex min-h-screen bg-neutral-100 dark:bg-neutral-950">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="h-16 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between px-6 md:px-8">
          <h1 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100 ml-12 md:ml-0">
            Configuración
          </h1>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <ProfileMenu email={user.email!} />
          </div>
        </header>

        <main className="flex-1 p-6 md:p-8 max-w-3xl">
          <h2 className="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
            Configuración de la cuenta
          </h2>

          {/* Información de la cuenta */}
          <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Mail className="w-5 h-5 text-neutral-500" />
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                Información de la cuenta
              </h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-neutral-100 dark:border-neutral-800">
                <span className="text-sm text-neutral-500">Correo</span>
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {user.email}
                </span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-neutral-500">
                  Cuenta creada
                </span>
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                  {new Date(user.created_at).toLocaleDateString('es-ES')}
                </span>
              </div>
            </div>
          </div>

          {/* Seguridad */}
          <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Shield className="w-5 h-5 text-neutral-500" />
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                Seguridad
              </h3>
            </div>
            <p className="text-sm text-neutral-500 mb-4">
              Cambia tu contraseña para mantener tu cuenta segura.
            </p>
            <Link
              href="/forgot-password"
              className="inline-block px-4 py-2 text-sm bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
            >
              Cambiar contraseña
            </Link>
          </div>

          {/* Suscripción */}
          <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6">
            <div className="flex items-center gap-2 mb-4">
              <CreditCard className="w-5 h-5 text-neutral-500" />
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">
                Suscripción
              </h3>
            </div>
            {subscription.active ? (
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
                    Plan {currentPlan?.name}
                  </p>
                  <p className="text-sm text-neutral-500">
                    ${currentPlan?.price}/mes · Activo
                  </p>
                </div>
                <Link
                  href="/pricing"
                  className="px-4 py-2 text-sm bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 rounded-lg hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                >
                  Cambiar plan
                </Link>
              </div>
            ) : (
              <div className="flex justify-between items-center">
                <p className="text-sm text-neutral-500">
                  No tienes una suscripción activa
                </p>
                <Link
                  href="/pricing"
                  className="px-4 py-2 text-sm bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 rounded-lg hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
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