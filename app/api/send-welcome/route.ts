import { Resend } from 'resend'
import { NextResponse } from 'next/server'

const resend = new Resend(process.env.RESEND_API_KEY)

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    await resend.emails.send({
      from: 'SaaS Starter <onboarding@resend.dev>',
      to: email,
      subject: '¡Bienvenido a SaaS Starter! 🚀',
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
          </head>
          <body style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px; background-color: #fafafa;">
            <div style="background: white; border-radius: 12px; padding: 40px; border: 1px solid #e5e5e5;">
              
              <!-- Logo/Nombre -->
              <h1 style="font-size: 24px; font-weight: bold; color: #0a0a0a; margin: 0 0 8px 0;">
                SaaS Starter
              </h1>
              <p style="color: #737373; font-size: 14px; margin: 0 0 32px 0;">
                Tu boilerplate listo para producción
              </p>

              <!-- Saludo -->
              <h2 style="font-size: 20px; font-weight: bold; color: #0a0a0a; margin: 0 0 16px 0;">
                ¡Bienvenido! 👋
              </h2>
              <p style="color: #404040; font-size: 16px; line-height: 1.6; margin: 0 0 24px 0;">
                Tu cuenta ha sido creada exitosamente. Ya tienes acceso a todo lo que necesitas para lanzar tu SaaS.
              </p>

              <!-- Features -->
              <div style="background: #fafafa; border-radius: 8px; padding: 24px; margin: 0 0 32px 0;">
                <p style="font-weight: bold; color: #0a0a0a; margin: 0 0 16px 0;">
                  Lo que tienes disponible:
                </p>
                <p style="color: #404040; margin: 0 0 8px 0;">🔐 Autenticación completa y segura</p>
                <p style="color: #404040; margin: 0 0 8px 0;">💳 Pagos con Stripe integrados</p>
                <p style="color: #404040; margin: 0 0 8px 0;">📊 Dashboard profesional</p>
                <p style="color: #404040; margin: 0;">⚙️ Configuración de cuenta</p>
              </div>

              <!-- CTA -->
              
                <a href="http://localhost:3000/dashboard" style="display: inline-block; background: #0a0a0a; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 15px;">Ir a mi Dashboard →</a>

              <!-- Footer -->
              <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 32px 0;" />
              <p style="color: #a3a3a3; font-size: 13px; margin: 0;">
                Este email fue enviado a ${email} porque creaste una cuenta en SaaS Starter.
              </p>
            </div>
          </body>
        </html>
      `,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error enviando email:', error)
    return NextResponse.json(
      { error: 'Error al enviar el email' },
      { status: 500 }
    )
  }
}