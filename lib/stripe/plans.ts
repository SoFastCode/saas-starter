export interface Plan {
  name: string
  description: string
  price: number
  priceId: string
  features: string[]
}

export const plans: Plan[] = [
  {
    name: 'Básico',
    description: 'Perfecto para empezar',
    price: 9,
    priceId: 'price_1ThKGPQ1PJrkRZvPzQaf0XTc',
    features: [
      'Hasta 10 proyectos',
      'Soporte por email',
      'Análisis básico',
    ],
  },
  {
    name: 'Pro',
    description: 'Para equipos en crecimiento',
    price: 29,
    priceId: 'price_1ThKIsQ1PJrkRZvPlORxuDQe',
    features: [
      'Proyectos ilimitados',
      'Soporte prioritario',
      'Análisis avanzado',
      'Integraciones premium',
    ],
  },
]