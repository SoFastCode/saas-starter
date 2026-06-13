import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-100 dark:bg-neutral-950">
      <div className="text-center px-6">
        <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-4">
          Error 404
        </p>
        <h1 className="text-6xl font-bold text-neutral-900 dark:text-neutral-100 mb-4">
          Página no encontrada
        </h1>
        <p className="text-neutral-500 dark:text-neutral-400 max-w-md mx-auto mb-8">
          La página que buscas no existe o fue movida. Verifica la URL o regresa al inicio.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/"
            className="px-6 py-2.5 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-900 rounded-lg font-medium hover:bg-neutral-800 dark:hover:bg-neutral-200 transition-colors"
          >
            Ir al inicio
          </Link>
          <Link
            href="/dashboard"
            className="px-6 py-2.5 bg-white dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-800 rounded-lg font-medium hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors"
          >
            Mi Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}