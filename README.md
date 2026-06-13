# 🚀 SaaS Starter Kit — Next.js + Supabase + Stripe

The most complete boilerplate to launch your SaaS in minutes, not months.
Authentication, payments, professional dashboard, and transactional emails — all production-ready.

---

## ✨ What's included?

- 🔐 **Complete Authentication** — Login, register, and password recovery with Supabase
- 💳 **Stripe Payments** — Checkout, subscriptions, and plan management
- 📊 **Professional Dashboard** — Sidebar, metrics, dark/light mode
- 👤 **Profile Menu** — Account settings and subscription status
- 📧 **Transactional Emails** — Automatic welcome email with Resend
- 🌙 **Dark/Light Mode** — Toggle with saved preference
- 🔔 **Toast Notifications** — Elegant notifications throughout the app
- 404 **Custom Error Page** — Consistent design with the rest of the product
- 🛡️ **Protected Routes** — Middleware that redirects unauthenticated users
- 🎨 **Elegant Design** — Professional neutral palette, fully customizable

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| Next.js 16 (App Router) | Main framework |
| Supabase | Authentication & database |
| Stripe | Payments & subscriptions |
| Resend | Transactional emails |
| Tailwind CSS v4 | Styling |
| TypeScript | Static typing |
| Lucide React | Icons |
| Sonner | Toast notifications |

---

## ⚡ Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/SoFastCode/saas-starter.git
cd saas-starter
npm install
```

### 2. Set up environment variables

Copy the example file and fill in your keys:

```bash
cp .env.example .env.local
```

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_public_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_secret_key

# Stripe
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_live_...
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Resend
RESEND_API_KEY=re_...
```

### 3. Set up Supabase

1. Create a project at [supabase.com](https://supabase.com)
2. Go to **Authentication → Sign In / Providers**
3. Enable **"Allow new users to sign up"**
4. Go to **URL Configuration** and add your production domain

### 4. Set up Stripe

1. Create an account at [stripe.com](https://stripe.com)
2. Create your products and plans in the catalog
3. Copy the **Price IDs** and update `lib/stripe/plans.ts`
4. Set up the webhook in your Stripe dashboard

### 5. Set up Resend

1. Create an account at [resend.com](https://resend.com)
2. Verify your domain
3. Update the `from` field in `app/api/send-welcome/route.ts`

### 6. Run the project

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📁 Project Structure

saas-starter/

├── app/

│   ├── login/              # Login page

│   ├── register/           # Register page

│   ├── forgot-password/    # Password recovery

│   ├── reset-password/     # New password

│   ├── dashboard/          # Protected panel

│   │   ├── settings/       # Account settings

│   │   ├── Sidebar.tsx     # Side navigation

│   │   ├── ProfileMenu.tsx # Profile menu

│   │   └── ThemeToggle.tsx # Dark mode toggle

│   ├── pricing/            # Pricing page

│   ├── api/

│   │   ├── checkout/       # Stripe checkout API

│   │   └── send-welcome/   # Welcome email API

│   ├── not-found.tsx       # 404 page

│   └── page.tsx            # Landing page

├── lib/

│   ├── supabase/           # Supabase clients

│   └── stripe/             # Stripe configuration

└── middleware.ts            # Route protection

---

## 🔧 Customization

### Change pricing plans
Edit `lib/stripe/plans.ts` with your Stripe Price IDs.

### Change the product name
Find and replace `SaaS Starter` across all files with your product name.

### Change colors
The design uses Tailwind's `neutral` palette. You can switch it to any color in the component files.

### Change the welcome email
Edit the HTML in `app/api/send-welcome/route.ts`.

---

## 📄 License

This boilerplate is for personal and commercial use. You can use it to build as many projects as you want.

---

## 💬 Support

Have questions? Reach me at [brayangonzales912@gmail.com](mailto:brayangonzales912@gmail.com)

---

Built with ❤️ for developers who want to ship fast.