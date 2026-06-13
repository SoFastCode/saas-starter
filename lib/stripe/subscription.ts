import { stripe } from './server'

export async function getSubscriptionStatus(email: string) {
  try {
    // Buscar el cliente en Stripe por email
    const customers = await stripe.customers.list({
      email,
      limit: 1,
    })

    if (customers.data.length === 0) {
      return { active: false, plan: null }
    }

    const customerId = customers.data[0].id

    // Buscar suscripciones activas de ese cliente
    const subscriptions = await stripe.subscriptions.list({
      customer: customerId,
      status: 'active',
      limit: 1,
    })

    if (subscriptions.data.length === 0) {
      return { active: false, plan: null }
    }

    const subscription = subscriptions.data[0]
    const priceId = subscription.items.data[0].price.id

    return {
      active: true,
      plan: priceId,
      currentPeriodEnd: subscription.items.data[0].current_period_end,
    }
  } catch (error) {
    console.error('Error al consultar suscripción:', error)
    return { active: false, plan: null }
  }
}