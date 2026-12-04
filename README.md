
# Hopify 🏥 AI-Powered Clinic Management SaaS

Hopify is a high-fidelity, enterprise-grade clinic management platform designed to automate clinical workflows using advanced AI agents. Built with Next.js 15, Tailwind CSS, and Lucide Icons, it offers a seamless experience for doctors, staff, and patients.

## 🌐 Live

- **Production**: https://hopify-frontend.vercel.app
- **API**: https://hopify-backend.onrender.com (Laravel, multi-tenant)
- **Backend repository**: [TheAmazingBuilder/Hopify-backend](https://github.com/TheAmazingBuilder/Hopify-backend)

Deployment model: `main` deploys to production on Vercel, `feature-hopify` deploys to a preview URL for testing before merge.

## 🚀 Live Demo Visuals

### 📊 Modern Dashboard
![Dashboard](public/screenshots/dashboard.png)
*Real-time hospital status, patient metrics, and AI live feed monitoring.*

### 🧠 AI Prescription & Triage
![AI Prescription](public/screenshots/ai-prescription.png)
*Advanced AI agents assisting doctors with diagnosis and treatment recommendations.*

### 📈 Clinical Analytics
![Analytics](public/screenshots/analytics.png)
*Deep operational insights, revenue growth tracking, and efficiency metrics.*

### 👥 Patient Management
![Patients](public/screenshots/patients.png)
*Comprehensive EMR system for tracking patient history and clinical records.*

---

## ✨ Key Features

- **AI Triage Agent**: Automated symptom analysis and patient prioritization.
- **AI Prescription Engine**: Safe, data-driven treatment suggestions.
- **Patient Portal**: Interactive portal for bookings and health records.
- **Analytics Hub**: 24/7 revenue and efficiency monitoring.
- **Hospital Capacity**: Real-time ward and bed occupancy tracking.
- **Security First**: HIPAA/GDPR compliant architecture with 256-bit encryption.

## 🛠️ Technology Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **State Management**: React Context & Hooks
- **Internationalization**: Custom i18n system (EN/FR)
- **Theme**: Dark/Light mode support with `next-themes`

## 📦 Installation

```bash
# Clone the repository
git clone https://github.com/TheAmazingBuilder/Hopify-frontend.git

# Install dependencies
npm install

# Configure the environment (never commit .env.local)
cp .env.example .env.local

# Run the development server
npm run dev
```

Environment variables (see `.env.example`):

- `NEXT_PUBLIC_API_URL`: Laravel API base URL (central domain, no trailing slash, no `/api/v1`)
- `NEXT_PUBLIC_SITE_URL`: public site URL, used for links and redirects

The frontend talks to the Laravel API through a server-side proxy (`/api/backend`), so the Sanctum token stays in an httpOnly cookie and never reaches browser JavaScript.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

*Hopify - The Future of Healthcare Intelligence.*
