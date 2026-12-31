import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — DOT",
  description:
    "How DOT collects, uses, secures, and lets you export or delete your data.",
  alternates: {
    canonical: "/privacy",
  },
};

const PRIVACY_SECTIONS = [
  {
    heading: "1. What We Collect",
    body: "When you use DOT, we collect the account details you provide (name, email, optional profile photo), fitness and nutrition data you log (workouts, weights, meals, hydration, sleep), and gym membership or coach connection records.",
  },
  {
    heading: "2. Camera, Photos & Location",
    body: "Camera and photo library access are used only when you choose to upload a profile photo, gym logo, or product image, scan a QR/barcode, or scan a meal. Location is used only when a gym owner pins a gym on the map.",
  },
  {
    heading: "3. AI Features",
    body: "Optional AI features (routine generation, meal ideas, nutrition insights, and meal photo scan) process only the inputs needed for that request through authenticated backend functions with rate limits. We do not sell your personal data.",
  },
  {
    heading: "4. Security & Storage",
    body: "Your data is stored securely in Supabase with Row Level Security enabled so users, trainers, and gym owners only access records they are authorized to view. Authentication tokens are stored in encrypted device storage.",
  },
  {
    heading: "5. Export & Deletion",
    body: "You can export your data (JSON) or permanently delete your account anytime inside Settings. Deleting your account removes your login, profile records, and uploaded files under your account folder.",
  },
  {
    heading: "6. Contact",
    body: "For privacy questions or data requests, contact the DOT support team at dotapp.official@gmail.com.",
  },
] as const;

export default function PrivacyPage() {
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
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[#64748B]">
            Effective January 1, 2027
          </p>
        </header>

        <div className="mt-8 space-y-6 rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xs sm:p-8">
          {PRIVACY_SECTIONS.map((section) => (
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
