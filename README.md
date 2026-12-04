![Hopify - Clinic management, made simple.](public/brand/banner.svg)

# Hopify

Clinic management platform for medical practices that want their day to run itself: patients, appointments, consultations, hospitalizations, pharmacy, lab, billing and staff, in one place, with an interface people actually enjoy using.

Hopify is multi-tenant by design. Every clinic gets its own isolated database and its own subdomain, so data never mixes between practices. The frontend in this repository talks to the [Hopify Laravel API](https://github.com/TheAmazingBuilder/Hopify-backend), which handles tenancy, authentication and all business rules.

## Live

- **App**: https://hopify-frontend.vercel.app
- **API**: https://hopify-backend.onrender.com
- **Backend**: [TheAmazingBuilder/Hopify-backend](https://github.com/TheAmazingBuilder/Hopify-backend)

![Dashboard](public/screenshots/dashboard.png)

## What it does

- **Dashboard** that reflects the real state of the clinic: today's appointments, bed occupancy by department, pharmacy and finance widgets, activity feed, alerts.
- **Patients**: full records, medical history, allergies, consultations timeline.
- **Appointments and scheduling**: doctor availability, conflict detection, daily queue.
- **Consultations**: a proper workspace to write the visit, order lab tests and imaging, and prescribe from the clinic's own medication catalog.
- **Hospitalizations**: admissions, bed management, discharges.
- **Pharmacy**: inventory, stock movements, prescriptions, sales.
- **Billing**: invoices, payments, tariffs per service.
- **HR**: employees, shifts, leave requests.
- **Laboratory**: orders and validation workflow.
- **Audit trail**: who did what, and when, across the clinic.

![Patients](public/screenshots/patients.png)

## How it is built

- **Next.js 15** (App Router) and **React 19**, styled with **Tailwind CSS**.
- **Typed API layer** in `lib/api/`: plain `fetch`, no extra dependency, works on server and client.
- **BFF proxy**: the browser never sees the API token. Calls go through `/api/backend`, which attaches the Sanctum token from an httpOnly cookie.
- **Multi-tenancy**: the clinic identifier chosen at login selects the tenant subdomain on the API side.
- **React Query** for server state, dark and light themes, EN/FR interface strings.

## Getting started

```bash
git clone https://github.com/TheAmazingBuilder/Hopify-frontend.git
cd Hopify-frontend
npm install
cp .env.example .env.local
npm run dev
```

Environment variables:

- `NEXT_PUBLIC_API_URL`: Laravel API base URL (central domain, no trailing slash, no `/api/v1`)
- `NEXT_PUBLIC_SITE_URL`: public site URL, used for links and redirects

You will need the backend running locally or point `NEXT_PUBLIC_API_URL` at the deployed API. See the [backend repository](https://github.com/TheAmazingBuilder/Hopify-backend) for its setup.

## Deployment

The app deploys on Vercel: `main` is production, `feature-hopify` gets a preview URL for every push so changes can be tested before merging. GitHub Actions runs typecheck, lint and build on every push and pull request.

## Roadmap

In progress or planned: notifications, patient queue management, teleconsultation, internal chat, AI-assisted triage and prescription support, patient portal.

## License

MIT. See [LICENSE](LICENSE) if present, otherwise ask.

---

*Hopify - software that lets clinics focus on patients, not paperwork.*
