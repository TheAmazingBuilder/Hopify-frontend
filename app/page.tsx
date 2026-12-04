"use client";

import Link from "next/link";
import Image from "next/image";
import { LogoMark as BrandLogoMark } from "@/components/brand/logo";
import { useState } from "react";
import { useTheme } from "next-themes";
import {
  Users,
  CalendarDays,
  Stethoscope,
  BedDouble,
  Pill,
  ReceiptText,
  FlaskConical,
  UserCog,
  LayoutDashboard,
  ShieldCheck,
  Database,
  KeyRound,
  ScrollText,
  ArrowRight,
  Check,
  Menu,
  X,
  Moon,
  Sun,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "@/context/language-context";

/* ------------------------------------------------------------------ */
/* Copy (FR / EN). French is the reference wording.                    */
/* ------------------------------------------------------------------ */

const copy = {
  fr: {
    nav: {
      modules: "Modules",
      how: "Fonctionnement",
      security: "Sécurité",
      pricing: "Tarifs",
      faq: "FAQ",
      login: "Se connecter",
      start: "Commencer",
      menu: "Ouvrir le menu",
      close: "Fermer le menu",
      theme: "Changer de thème",
      lang: "Choisir la langue",
    },
    hero: {
      eyebrow: "Logiciel de gestion pour cliniques et hôpitaux",
      title: "Toute votre clinique, dans un seul logiciel.",
      sub: "Hopify réunit les dossiers patients, les rendez-vous, les consultations, les hospitalisations, la pharmacie et la facturation dans une plateforme unique, pensée pour les équipes soignantes et administratives.",
      ctaPrimary: "Créer ma clinique",
      ctaSecondary: "Se connecter",
      note: "Chaque clinique dispose de sa propre base de données, isolée des autres.",
      alt: "Tableau de bord Hopify : indicateurs d'activité, rendez-vous du jour et occupation des lits",
    },
    modules: {
      title: "Les modules dont votre clinique a besoin",
      sub: "Chaque module partage les mêmes données : un patient enregistré à l'accueil est visible par le médecin, la pharmacie et la facturation, sans ressaisie.",
      items: [
        { icon: Users, name: "Patients", desc: "Dossiers patients complets : identité, antécédents, documents et historique des visites." },
        { icon: CalendarDays, name: "Rendez-vous", desc: "Agenda par médecin, disponibilités, file d'attente du jour et rappels de consultation." },
        { icon: Stethoscope, name: "Consultations", desc: "Motif, examen, diagnostic et plan de soins, avec ordonnances liées au dossier." },
        { icon: BedDouble, name: "Hospitalisations", desc: "Admissions, occupation des lits par service et sorties, suivies en temps réel." },
        { icon: Pill, name: "Pharmacie", desc: "Stock de médicaments, ordonnances délivrées et mouvements d'inventaire tracés." },
        { icon: FlaskConical, name: "Laboratoire", desc: "Demandes d'analyses, résultats et validation, rattachés au dossier du patient." },
        { icon: ReceiptText, name: "Facturation", desc: "Factures, paiements et tarifs des actes, avec un suivi clair des montants dus." },
        { icon: UserCog, name: "Ressources humaines", desc: "Personnel, rôles, congés et affectations par service, gérés au même endroit." },
        { icon: LayoutDashboard, name: "Tableau de bord", desc: "Indicateurs d'activité, alertes et occupation des lits, dès la connexion." },
      ],
      alt: "Liste des patients dans Hopify, avec recherche et accès rapide au dossier",
      splitTitle: "Le dossier patient, au centre de tout",
      splitText: "Accueil, consultation, laboratoire, pharmacie et facturation travaillent sur le même dossier. L'information saisie une fois sert à toute l'équipe, et chaque action est journalisée.",
      splitPoints: ["Historique complet des visites et des actes", "Ordonnances et résultats rattachés au dossier", "Accès contrôlé par rôle : médecin, infirmier, accueil, administration"],
    },
    how: {
      title: "Comment ça fonctionne",
      steps: [
        { n: "1", title: "Créez votre clinique", desc: "Inscrivez votre établissement en quelques minutes. Hopify crée automatiquement l'espace de votre clinique et son administrateur." },
        { n: "2", title: "Invitez votre équipe", desc: "Ajoutez médecins, infirmiers et personnel d'accueil, chacun avec le rôle et les accès qui lui correspondent." },
        { n: "3", title: "Gérez au quotidien", desc: "Enregistrez les patients, planifiez les rendez-vous, suivez les lits et facturez, depuis un seul écran." },
      ],
    },
    security: {
      title: "Vos données, isolées et protégées",
      sub: "Hopify est multi-tenant : chaque clinique fonctionne dans son propre espace, avec sa propre base de données. Aucune clinique ne peut voir les données d'une autre.",
      items: [
        { icon: Database, title: "Une base de données par clinique", desc: "Les données de chaque établissement sont physiquement séparées, pas simplement filtrées." },
        { icon: KeyRound, title: "Accès par rôle", desc: "Permissions fines par profil : un membre de l'accueil ne voit pas ce qu'un médecin voit." },
        { icon: ScrollText, title: "Journal d'audit", desc: "Chaque action sensible est enregistrée : qui a fait quoi, et quand." },
        { icon: ShieldCheck, title: "Connexions sécurisées", desc: "Authentification par jetons, mots de passe hachés et réinitialisation contrôlée." },
      ],
    },
    pricing: {
      title: "Une tarification simple",
      sub: "Des formules adaptées à la taille de votre établissement, sans frais cachés. Consultez le détail des offres et choisissez celle qui correspond à votre clinique.",
      cta: "Voir les tarifs",
      points: ["Tous les modules inclus", "Utilisateurs selon votre formule", "Mises à jour et maintenance comprises"],
    },
    faq: {
      title: "Questions fréquentes",
      items: [
        { q: "Hopify convient-il aux petites cliniques ?", a: "Oui. Hopify s'adapte aussi bien à un cabinet de quelques praticiens qu'à un établissement avec plusieurs services. Vous activez les modules dont vous avez besoin." },
        { q: "Les données de ma clinique sont-elles séparées de celles des autres ?", a: "Oui. Chaque clinique dispose de sa propre base de données. Les informations de vos patients ne sont jamais mélangées avec celles d'un autre établissement." },
        { q: "Qui peut accéder à quoi dans mon équipe ?", a: "L'administrateur de la clinique attribue un rôle à chaque membre : médecin, infirmier, accueil, pharmacie, administration. Chaque rôle n'accède qu'aux fonctions qui le concernent." },
        { q: "Puis-je importer mes patients existants ?", a: "Vous pouvez enregistrer vos patients progressivement dans Hopify. Contactez-nous pour préparer la reprise de vos données actuelles." },
        { q: "Comment démarrer ?", a: "Cliquez sur « Créer ma clinique », renseignez le nom de votre établissement et votre compte administrateur. Votre espace est prêt immédiatement." },
      ],
    },
    final: {
      title: "Prêt à organiser votre clinique ?",
      sub: "Créez votre espace Hopify et invitez votre équipe dès aujourd'hui.",
      cta: "Créer ma clinique",
    },
    footer: {
      tagline: "Le logiciel de gestion pour cliniques et hôpitaux.",
      product: "Produit",
      account: "Compte",
      legal: "Tous droits réservés.",
    },
  },
  en: {
    nav: {
      modules: "Modules",
      how: "How it works",
      security: "Security",
      pricing: "Pricing",
      faq: "FAQ",
      login: "Sign in",
      start: "Get started",
      menu: "Open menu",
      close: "Close menu",
      theme: "Toggle theme",
      lang: "Choose language",
    },
    hero: {
      eyebrow: "Management software for clinics and hospitals",
      title: "Your whole clinic, in one software.",
      sub: "Hopify brings patient records, appointments, consultations, hospitalizations, pharmacy and billing together in one platform, built for care and administrative teams.",
      ctaPrimary: "Create my clinic",
      ctaSecondary: "Sign in",
      note: "Each clinic gets its own database, isolated from the others.",
      alt: "Hopify dashboard: activity indicators, today's appointments and bed occupancy",
    },
    modules: {
      title: "The modules your clinic needs",
      sub: "Every module shares the same data: a patient registered at reception is visible to the doctor, the pharmacy and billing, with no re-entry.",
      items: [
        { icon: Users, name: "Patients", desc: "Complete patient records: identity, history, documents and visit history." },
        { icon: CalendarDays, name: "Appointments", desc: "Schedules per doctor, availability, today's queue and consultation reminders." },
        { icon: Stethoscope, name: "Consultations", desc: "Complaint, examination, diagnosis and care plan, with prescriptions linked to the record." },
        { icon: BedDouble, name: "Hospitalizations", desc: "Admissions, bed occupancy by department and discharges, tracked in real time." },
        { icon: Pill, name: "Pharmacy", desc: "Medication stock, dispensed prescriptions and traced inventory movements." },
        { icon: FlaskConical, name: "Laboratory", desc: "Lab orders, results and validation, attached to the patient record." },
        { icon: ReceiptText, name: "Billing", desc: "Invoices, payments and procedure tariffs, with clear tracking of amounts due." },
        { icon: UserCog, name: "Human resources", desc: "Staff, roles, leave and department assignments, managed in one place." },
        { icon: LayoutDashboard, name: "Dashboard", desc: "Activity indicators, alerts and bed occupancy, right at sign-in." },
      ],
      alt: "Patient list in Hopify, with search and quick access to the record",
      splitTitle: "The patient record, at the center of everything",
      splitText: "Reception, consultation, laboratory, pharmacy and billing all work on the same record. Information entered once serves the whole team, and every action is logged.",
      splitPoints: ["Full history of visits and procedures", "Prescriptions and results attached to the record", "Role-based access: doctor, nurse, reception, administration"],
    },
    how: {
      title: "How it works",
      steps: [
        { n: "1", title: "Create your clinic", desc: "Register your facility in a few minutes. Hopify automatically creates your clinic workspace and its administrator." },
        { n: "2", title: "Invite your team", desc: "Add doctors, nurses and reception staff, each with the role and access that fits them." },
        { n: "3", title: "Manage day to day", desc: "Register patients, schedule appointments, track beds and bill, from a single screen." },
      ],
    },
    security: {
      title: "Your data, isolated and protected",
      sub: "Hopify is multi-tenant: each clinic runs in its own workspace, with its own database. No clinic can see another clinic's data.",
      items: [
        { icon: Database, title: "One database per clinic", desc: "Each facility's data is physically separated, not merely filtered." },
        { icon: KeyRound, title: "Role-based access", desc: "Fine-grained permissions per profile: reception staff do not see what a doctor sees." },
        { icon: ScrollText, title: "Audit log", desc: "Every sensitive action is recorded: who did what, and when." },
        { icon: ShieldCheck, title: "Secure sign-in", desc: "Token authentication, hashed passwords and controlled password resets." },
      ],
    },
    pricing: {
      title: "Simple pricing",
      sub: "Plans matched to the size of your facility, with no hidden fees. See the full details and pick the plan that fits your clinic.",
      cta: "See pricing",
      points: ["All modules included", "Users according to your plan", "Updates and maintenance included"],
    },
    faq: {
      title: "Frequently asked questions",
      items: [
        { q: "Is Hopify suitable for small clinics?", a: "Yes. Hopify fits a practice with a few practitioners as well as a facility with several departments. You enable the modules you need." },
        { q: "Is my clinic's data separated from other clinics?", a: "Yes. Each clinic has its own database. Your patients' information is never mixed with another facility's." },
        { q: "Who can access what in my team?", a: "The clinic administrator assigns a role to each member: doctor, nurse, reception, pharmacy, administration. Each role only accesses the functions that concern it." },
        { q: "Can I import my existing patients?", a: "You can register your patients progressively in Hopify. Contact us to prepare the migration of your current data." },
        { q: "How do I get started?", a: "Click \"Create my clinic\", enter your facility name and your administrator account. Your workspace is ready immediately." },
      ],
    },
    final: {
      title: "Ready to organize your clinic?",
      sub: "Create your Hopify workspace and invite your team today.",
      cta: "Create my clinic",
    },
    footer: {
      tagline: "Management software for clinics and hospitals.",
      product: "Product",
      account: "Account",
      legal: "All rights reserved.",
    },
  },
} as const;

type Copy = (typeof copy)["fr"];

/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */

function LogoMark() {
  return (
    <span className="flex items-center gap-2.5">
      <BrandLogoMark className="h-9 w-9" />
      <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
        Hopify<span className="text-[#0B5A66] dark:text-teal-400">.</span>
      </span>
    </span>
  );
}

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0B5A66] focus-visible:ring-offset-2 dark:focus-visible:ring-teal-400 dark:focus-visible:ring-offset-slate-950";

function SectionHeading({ title, sub }: { title: string; sub?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <h2 className="text-balance text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
        {title}
      </h2>
      {sub ? (
        <p className="mt-4 text-pretty text-base leading-relaxed text-slate-600 dark:text-slate-400">
          {sub}
        </p>
      ) : null}
    </div>
  );
}

function BrowserFrame({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_48px_-16px_rgba(15,23,42,0.18)] ring-1 ring-slate-900/5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-[0_24px_48px_-16px_rgba(0,0,0,0.55)] dark:ring-white/5">
      <div
        className="flex h-10 items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-4 dark:border-slate-800 dark:bg-slate-800/60"
        aria-hidden="true"
      >
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
      </div>
      <div className="overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={1925}
          height={965}
          priority={priority}
          className="h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Page                                                                */
/* ------------------------------------------------------------------ */

export default function LandingPage() {
  const { language, setLanguage } = useTranslation();
  const { resolvedTheme, setTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const t: Copy = language === "en" ? (copy.en as unknown as Copy) : copy.fr;

  const navLinks = [
    { href: "#modules", label: t.nav.modules },
    { href: "#fonctionnement", label: t.nav.how },
    { href: "#securite", label: t.nav.security },
    { href: "/pricing", label: t.nav.pricing },
    { href: "#faq", label: t.nav.faq },
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 antialiased selection:bg-[#0B5A66]/15 selection:text-[#083F49] dark:bg-slate-950 dark:text-slate-100 dark:selection:bg-teal-400/20 dark:selection:text-teal-100">
      <style>{`
        @keyframes hopify-rise {
          from { opacity: 0; transform: translateY(14px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .hopify-rise {
          animation: hopify-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        @media (prefers-reduced-motion: reduce) {
          .hopify-rise { animation: none; }
        }
      `}</style>
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Hopify" className={cn("rounded-xl", focusRing)}>
            <LogoMark />
          </Link>

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navigation principale">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-md py-1 text-sm font-semibold text-slate-600 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-[#0B5A66] after:transition-all after:duration-300 hover:text-[#0B5A66] hover:after:w-full dark:text-slate-300 dark:after:bg-teal-300 dark:hover:text-teal-300",
                  focusRing
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div
              className="hidden items-center rounded-full border border-slate-200 p-0.5 dark:border-slate-700 sm:flex"
              role="group"
              aria-label={t.nav.lang}
            >
              {(["fr", "en"] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setLanguage(lang)}
                  aria-pressed={language === lang}
                  className={cn(
                    "rounded-full px-2.5 py-1 text-xs font-bold uppercase transition-colors",
                    language === lang
                      ? "bg-[#0B5A66] text-white"
                      : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white",
                    focusRing
                  )}
                >
                  {lang}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              aria-label={t.nav.theme}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800",
                focusRing
              )}
            >
              {resolvedTheme === "dark" ? (
                <Sun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <Link
              href="/login"
              className={cn(
                "hidden h-10 items-center rounded-xl px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800 sm:inline-flex",
                focusRing
              )}
            >
              {t.nav.login}
            </Link>
            <Link
              href="/signup"
              className={cn(
                "hidden h-10 items-center rounded-xl bg-[#0B5A66] px-4 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#094A54] hover:shadow-md active:translate-y-0 sm:inline-flex",
                focusRing
              )}
            >
              {t.nav.start}
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t.nav.close : t.nav.menu}
              aria-expanded={mobileOpen}
              className={cn(
                "flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-700 dark:border-slate-700 dark:text-slate-200 lg:hidden",
                focusRing
              )}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <nav
            className="border-t border-slate-200 px-4 py-4 dark:border-slate-800 lg:hidden"
            aria-label="Navigation mobile"
          >
            <ul className="space-y-1">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block rounded-lg px-3 py-2.5 text-base font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800",
                      focusRing
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li className="flex gap-3 pt-3">
                <Link
                  href="/login"
                  className={cn(
                    "flex-1 rounded-xl border border-slate-300 px-4 py-2.5 text-center text-sm font-semibold dark:border-slate-700",
                    focusRing
                  )}
                >
                  {t.nav.login}
                </Link>
                <Link
                  href="/signup"
                  className={cn(
                    "flex-1 rounded-xl bg-[#0B5A66] px-4 py-2.5 text-center text-sm font-semibold text-white",
                    focusRing
                  )}
                >
                  {t.nav.start}
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>

      <main>
        {/* Hero */}
        <section className="border-b border-slate-100 bg-[#F7FAFA] dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pb-20 lg:pt-20">
            <div className="mx-auto max-w-3xl text-center">
              <p className="hopify-rise text-sm font-bold uppercase tracking-widest text-[#0B5A66] dark:text-teal-300">
                {t.hero.eyebrow}
              </p>
              <h1
                className="hopify-rise mt-4 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "80ms" }}
              >
                {t.hero.title}
              </h1>
              <p
                className="hopify-rise mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-slate-600 dark:text-slate-400"
                style={{ animationDelay: "160ms" }}
              >
                {t.hero.sub}
              </p>
              <div
                className="hopify-rise mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
                style={{ animationDelay: "240ms" }}
              >
                <Link
                  href="/signup"
                  className={cn(
                    "inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#0B5A66] px-6 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#094A54] hover:shadow-md active:translate-y-0 sm:w-auto",
                    focusRing
                  )}
                >
                  {t.hero.ctaPrimary}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login"
                  className={cn(
                    "inline-flex h-12 w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-6 text-base font-semibold text-slate-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-400 hover:shadow-sm active:translate-y-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 sm:w-auto",
                    focusRing
                  )}
                >
                  {t.hero.ctaSecondary}
                </Link>
              </div>
              <p
                className="hopify-rise mt-5 text-sm text-slate-500 dark:text-slate-400"
                style={{ animationDelay: "300ms" }}
              >
                {t.hero.note}
              </p>
            </div>

            <div
              className="hopify-rise mx-auto mt-12 max-w-5xl lg:mt-16"
              style={{ animationDelay: "380ms" }}
            >
              <BrowserFrame src="/screenshots/dashboard.png" alt={t.hero.alt} priority />
            </div>
          </div>
        </section>

        {/* Modules */}
        <section id="modules" className="scroll-mt-20">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <SectionHeading title={t.modules.title} sub={t.modules.sub} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {t.modules.items.map((item) => (
                <li
                  key={item.name}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B5A66]/40 hover:shadow-[0_12px_24px_-12px_rgba(15,23,42,0.18)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B5A66]/10 text-[#0B5A66] ring-1 ring-inset ring-[#0B5A66]/10 dark:bg-teal-400/10 dark:text-teal-300 dark:ring-teal-400/10">
                    <item.icon className="h-[22px] w-[22px]" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-base font-bold text-slate-900 dark:text-white">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ul>

            {/* Patient record split */}
            <div className="mt-16 grid items-center gap-10 lg:mt-24 lg:grid-cols-2">
              <div>
                <h3 className="text-balance text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  {t.modules.splitTitle}
                </h3>
                <p className="mt-4 max-w-prose text-pretty leading-relaxed text-slate-600 dark:text-slate-400">
                  {t.modules.splitText}
                </p>
                <ul className="mt-6 space-y-3">
                  {t.modules.splitPoints.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-slate-700 dark:text-slate-200">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-600/10 text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span className="text-sm font-medium leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <BrowserFrame src="/screenshots/patients.png" alt={t.modules.alt} />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          id="fonctionnement"
          className="scroll-mt-20 border-y border-slate-100 bg-[#F7FAFA] dark:border-slate-800 dark:bg-slate-900/40"
        >
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <SectionHeading title={t.how.title} />
            <ol className="mt-12 grid gap-8 md:grid-cols-3">
              {t.how.steps.map((step) => (
                <li key={step.n} className="text-center md:text-left">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#0B5A66] text-lg font-extrabold text-white shadow-[0_8px_16px_-8px_rgba(11,90,102,0.6)] ring-4 ring-[#0B5A66]/10 dark:ring-teal-400/10">
                    {step.n}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
                    {step.title}
                  </h3>
                  <p className="mx-auto mt-2 max-w-sm text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-400 md:mx-0">
                    {step.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Security */}
        <section id="securite" className="scroll-mt-20">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <SectionHeading title={t.security.title} sub={t.security.sub} />
            <ul className="mt-12 grid gap-5 sm:grid-cols-2">
              {t.security.items.map((item) => (
                <li
                  key={item.title}
                  className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0B5A66]/40 hover:shadow-[0_12px_24px_-12px_rgba(15,23,42,0.18)] dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B5A66]/10 text-[#0B5A66] ring-1 ring-inset ring-[#0B5A66]/10 dark:bg-teal-400/10 dark:text-teal-300 dark:ring-teal-400/10">
                    <item.icon className="h-[22px] w-[22px]" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {item.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Pricing teaser */}
        <section className="border-y border-slate-100 bg-[#F7FAFA] dark:border-slate-800 dark:bg-slate-900/40">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <SectionHeading title={t.pricing.title} sub={t.pricing.sub} />
              <ul className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-8">
                {t.pricing.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200"
                  >
                    <Check className="h-4 w-4 text-emerald-700 dark:text-emerald-300" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                href="/pricing"
                className={cn(
                  "mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-[#0B5A66] px-6 text-base font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#094A54] hover:shadow-md active:translate-y-0",
                  focusRing
                )}
              >
                {t.pricing.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-20">
          <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
            <SectionHeading title={t.faq.title} />
            <div className="mt-10 space-y-3">
              {t.faq.items.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors duration-200 hover:border-[#0B5A66]/40 open:border-[#0B5A66]/40 dark:border-slate-800 dark:bg-slate-900 dark:shadow-none"
                >
                  <summary
                    className={cn(
                      "flex cursor-pointer list-none items-center justify-between gap-4 rounded-md text-base font-bold text-slate-900 dark:text-white [&::-webkit-details-marker]:hidden",
                      focusRing
                    )}
                  >
                    {item.q}
                    <ChevronDown
                      className="h-5 w-5 shrink-0 text-slate-400 transition-transform duration-300 group-open:rotate-180"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="mt-3 max-w-prose text-pretty text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="bg-[#0B5A66]">
          <div className="mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 lg:px-8 lg:py-24">
            <h2 className="text-balance text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {t.final.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-teal-50/90">
              {t.final.sub}
            </p>
            <Link
              href="/signup"
              className={cn(
                "mt-8 inline-flex h-12 items-center gap-2 rounded-xl bg-white px-6 text-base font-semibold text-[#0B5A66] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-50 hover:shadow-md active:translate-y-0",
                focusRing
              )}
            >
              {t.final.cta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <LogoMark />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                {t.footer.tagline}
              </p>
            </div>
            <nav aria-label={t.footer.product}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                {t.footer.product}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={cn(
                        "relative rounded-md py-0.5 text-slate-600 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-[#0B5A66] after:transition-all after:duration-300 hover:text-[#0B5A66] hover:after:w-full dark:text-slate-400 dark:after:bg-teal-300 dark:hover:text-teal-300",
                        focusRing
                      )}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav aria-label={t.footer.account}>
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
                {t.footer.account}
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <Link
                    href="/login"
                    className={cn(
                      "relative rounded-md py-0.5 text-slate-600 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-[#0B5A66] after:transition-all after:duration-300 hover:text-[#0B5A66] hover:after:w-full dark:text-slate-400 dark:after:bg-teal-300 dark:hover:text-teal-300",
                      focusRing
                    )}
                  >
                    {t.nav.login}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/signup"
                    className={cn(
                      "relative rounded-md py-0.5 text-slate-600 transition-colors after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-[#0B5A66] after:transition-all after:duration-300 hover:text-[#0B5A66] hover:after:w-full dark:text-slate-400 dark:after:bg-teal-300 dark:hover:text-teal-300",
                      focusRing
                    )}
                  >
                    {t.nav.start}
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
          <p className="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
            © {new Date().getFullYear()} Hopify. {t.footer.legal}
          </p>
        </div>
      </footer>
    </div>
  );
}
