import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service — DOT",
  description:
    "Terms governing use of DOT for gym members, personal trainers, and gym owners.",
  alternates: {
    canonical: "/terms",
  },
};

const TERMS_SECTIONS = [
  {
    heading: "1. Using DOT",
    body: "DOT connects gym members, personal trainers, and gym owners for workout tracking, nutrition logging, coaching chat, check-ins, and gym membership management.",
  },
  {
    heading: "2. Health & Fitness Disclaimer",
    body: "DOT provides general fitness, workout, and nutrition tracking tools. It is not medical advice. Consult a qualified physician before starting any new exercise or diet program.",
  },
  {
    heading: "3. Gym Memberships & Payments",
    body: "Gym membership plans and Pro Shop reservations are offered directly by your linked gym. Direct UPI or front-desk payments settle directly with the gym; confirm pricing, refund rules, and renewal terms with your gym.",
  },
  {
    heading: "4. Acceptable Use",
    body: "You agree to provide accurate account information, respect other members and coaches in chat, and not attempt to misuse AI limits, QR check-in codes, or security controls.",
  },
  {
    heading: "5. Account Termination",
    body: "You may delete your account anytime from Settings. We may suspend accounts involved in abuse, fraud, or unauthorized access.",
  },
  {
    heading: "6. Updates",
    body: "We may update these terms as DOT adds new features. Continued use of the app after updates constitutes acceptance of the revised terms.",
  },
] as const;

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#F3F6FA] text-[#0F172A]">
      <main className="mx-auto max-w-2xl px-6 py-16 sm:py-20">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#475569] transition-colors hover:text-[#0F172A]"
        >
          ← Back to DOT
        </Link>

        <header className="mt-8">
          <h1 className="text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Effective January 1, 2027
          </p>
        </header>

        <div className="mt-8 space-y-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
          {TERMS_SECTIONS.map((section) => (
            <section key={section.heading} className="space-y-1.5">
              <h2 className="text-base font-semibold text-[#0F172A]">
                {section.heading}
              </h2>
              <p className="text-sm leading-relaxed text-[#475569]">
                {section.body}
              </p>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
