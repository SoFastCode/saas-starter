import Link from 'next/link'
import { plans } from '@/lib/stripe/plans'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <span className="text-xl font-bold text-gray-900">SaaS Starter</span>
          <div className="flex gap-4 items-center">
            <Link href="/login" className="text-gray-600 hover:text-gray-900">
              Iniciar sesión
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              Empezar gratis
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
          Lanza tu SaaS en{' '}
          <span className="text-indigo-600">minutos</span>, no meses
        </h1>
        <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
          Todo lo que necesitas para empezar: autenticación, pagos con Stripe y
          un dashboard listo para usar. Tú solo enfócate en tu idea.
        </p>
        <div className="mt-10 flex gap-4 justify-center">
          <Link
            href="/register"
            className="px-8 py-4 bg-indigo-600 text-white rounded-lg text-lg font-medium hover:bg-indigo-700"
          >
            Comenzar ahora
          </Link>
          <Link
            href="/pricing"
            className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg text-lg font-medium hover:bg-gray-50"
          >
            Ver precios
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="bg-gray-50 py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-16">
            Todo incluido
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Autenticación',
                desc: 'Login y registro seguros con Supabase, listos para producción.',
                icon: '🔐',
              },
              {
                title: 'Pagos con Stripe',
                desc: 'Cobra suscripciones desde el primer día con checkout integrado.',
                icon: '💳',
              },
              {
                title: 'Dashboard',
                desc: 'Panel protegido para tus usuarios, completamente funcional.',
                icon: '📊',
              },
            ].map((f) => (
              <div key={f.title} className="bg-white p-8 rounded-2xl shadow-sm">
                <div className="text-4xl mb-4">{f.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-gray-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Precios simples
          </h2>
          <p className="text-gray-600 mb-12">
            Desde ${plans[0].price}/mes. Sin sorpresas.
          </p>
          <Link
            href="/pricing"
            className="inline-block px-8 py-4 bg-indigo-600 text-white rounded-lg text-lg font-medium hover:bg-indigo-700"
          >
            Ver todos los planes
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-100 py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-500 text-sm">
          © 2025 SaaS Starter. Construido con Next.js, Supabase y Stripe.
        </div>
      </footer>
    </div>
  )
}