export const products = [
  {
    id: "liratek",
    title: "LiraTek - POS & Money Operations for Phone Shops",
    role: "Founder · Product & Engineering",
    type: "Desktop, Web SaaS & Mobile · Dec 2025 - Present",
    link: "https://liratek.shop",
    instagram: "https://www.instagram.com/liratek",
    logo: "previews/liratek-logo.png",
    platforms: ["Desktop app · Windows", "Desktop app · macOS", "Web app", "Mobile · Android", "Mobile · iOS"],
    preview: { video: "previews/liratek-demo.mp4", poster: "previews/liratek-cover.jpg", alt: "LiraTek point of sale on desktop and mobile" },
    screenshots: [
      { src: "previews/liratek-4.5.jpg", alt: "LiraTek checkout in dollars or lira" },
      { src: "previews/liratek-8.jpg", alt: "LiraTek OMT and Whish money transfers" },
      { src: "previews/liratek-14.5.jpg", alt: "LiraTek MTC and Alfa recharges" }
    ],
    description: "Point-of-sale and money-operations platform for mobile phone shops in Lebanon. It handles dual USD/LBP cash, OMT and Whish money transfers, MTC and Alfa recharges, customer debts, repairs and daily closing. One codebase ships an offline-first desktop app (built for frequent power and internet cuts), a multi-tenant web SaaS with subscriptions, and a mobile app.",
    tech: ["React 19", "TypeScript", "Electron", "Express", "SQLite", "Expo", "MCP", "Fly.io", "Vercel"],
    features: [
      "Ran the product end to end: competitor research, roadmap and sprint backlog, 69 feature specs, release notes, bilingual EN/AR landing page and lead lists.",
      "Spec-driven development with Claude Code agents for backend, database, DevOps, Electron and frontend work."
    ],
    architecture: [
      "Two products, one codebase: an offline-first desktop app (local SQLite, keeps selling with no internet or power) and an online multi-tenant web app.",
      "Each shop gets its own subdomain, with DNS created automatically when the shop is provisioned.",
      "Strict tenant isolation: every record is scoped to its shop, enforced in code and checked in CI.",
      "License keys unlock the desktop app; web shops run on subscriptions (active, grace, read-only) managed from a super-admin control plane.",
      "Invite-only sign-up with single-use tokens.",
      "Inventory with barcodes and IMEI/serial tracking; WhatsApp messages through the Meta Cloud API."
    ],
    inProgress: [
      "ChatGPT app: shop owners ask ChatGPT about their own sales, debts and balances (read-only).",
      "MCP connector with per-shop support API keys, so Claude can read a shop's data to help with support; writes refused by design.",
      "Mobile app for iPhone and Android (Android builds in testing).",
      "Self-serve free trial and a full Arabic interface."
    ]
  },
  {
    id: "booklyy",
    title: "Booklyy - Salon Booking SaaS with a WhatsApp AI Agent",
    role: "Founder · Product & Engineering",
    type: "Multi-tenant SaaS · Nov 2026 - Present",
    logo: "previews/booklyy-logo.png",
    platforms: ["Web app", "Mobile web booking page", "WhatsApp AI assistant"],
    preview: { poster: "previews/booklyy-booking-mobile.jpg", alt: "Booklyy online booking page in English and Arabic" },
    screenshots: [
      { src: "previews/booklyy-assistant.jpg", alt: "Booklyy WhatsApp AI assistant test console" },
      { src: "previews/booklyy-dashboard.jpg", alt: "Booklyy salon dashboard" },
      { src: "previews/booklyy-services.jpg", alt: "Booklyy services with USD and LBP prices" }
    ],
    description: "Booking platform for manicure, pedicure and wellness salons, starting in Lebanon (English/Arabic, USD/LBP). An LLM agent books, reschedules and cancels appointments over WhatsApp in Arabic, English and Arabizi.",
    tech: ["Next.js 16", "React 19", "Supabase", "PostgreSQL (RLS)", "Vercel AI Gateway", "Claude", "Gemini", "n8n"],
    features: [
      "Identified the AI use case and wrote the PRD: user roles, 9 modules, 3 phases with \u201cdone when\u201d success criteria, and a risk register for LLM errors.",
      "Guarded against hallucinated bookings with server-side availability checks and confirmation before booking.",
      "Kept human oversight via staff handoff, and added model fallback (Claude, Gemini)."
    ],
    architecture: [
      "Multi-tenant Next.js app on Supabase, with row-level security per salon and database tests that block double bookings.",
      "Public booking link for each salon, in English and Arabic (right-to-left), with prices in USD and LBP.",
      "Salon dashboard: calendar, point of sale, clients, staff, services, packages, offers, reports and cash till.",
      "WhatsApp AI assistant with tool calling (list services, find slots, book, reschedule, cancel, hand off to staff), plus a test console for owners.",
      "Subscriptions and billing through Stripe."
    ],
    inProgress: [
      "AI voice agent that answers the salon's phone calls and books, reschedules or cancels appointments.",
      "WhatsApp self-onboarding: salons connect their own WhatsApp Business number in a few clicks.",
      "Loyalty points and automated reminders."
    ]
  }
];
