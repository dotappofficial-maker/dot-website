import type { Metadata } from "next";
import Link from "next/link";
import DotGrid from "@/components/DotGrid";
import { HeroPhoneMockup } from "@/components/PhoneMockups";
import { RolePillars } from "@/components/RolePillars";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

function StoreBadges() {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-3">
      {/* Primary CTA: Direct Android APK */}
      <a
        href="https://github.com/dotappofficial-maker/dot-website/releases/download/v1.0.0/DOT-v1.0.0.apk"
        download
        className="inline-flex items-center gap-2.5 rounded-xl bg-[#0F172A] px-5 py-3 text-left text-white transition-opacity hover:opacity-90"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-current"
        >
          <path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-7 2h14v2H5v-2z" />
        </svg>
        <span className="leading-tight">
          <span className="block text-[10px] font-normal text-white/75">
            Direct Download
          </span>
          <span className="block text-sm font-semibold">Android APK</span>
        </span>
      </a>

      {/* App Store — Coming Soon (white card, washed-out dark Apple icon) */}
      <span
        aria-disabled="true"
        className="inline-flex cursor-not-allowed select-none items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white/70 px-5 py-3 text-left text-[#64748B]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 fill-[#0F172A] opacity-55"
        >
          <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
        </svg>
        <span className="leading-tight">
          <span className="block text-[10px] font-normal text-[#94A3B8]">
            Coming Soon
          </span>
          <span className="block text-sm font-semibold">App Store</span>
        </span>
      </span>

      {/* Google Play — Coming Soon (white card, washed-out multicolor Play icon) */}
      <span
        aria-disabled="true"
        className="inline-flex cursor-not-allowed select-none items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white/70 px-5 py-3 text-left text-[#64748B]"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-5 w-5 opacity-55"
        >
          <path
            fill="#4285F4"
            d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.517.224-.995.609-1.34z"
          />
          <path
            fill="#34A853"
            d="M14.5 11.293l2.302-2.302L5.864 2.658 14.5 11.293z"
          />
          <path
            fill="#FBBC04"
            d="M17.699 9.695l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.493-2.305z"
          />
          <path
            fill="#EA4335"
            d="M14.5 12.707l-8.636 8.635 10.938-6.333-2.302-2.302z"
          />
        </svg>
        <span className="leading-tight">
          <span className="block text-[10px] font-normal text-[#94A3B8]">
            Coming Soon
          </span>
          <span className="block text-sm font-semibold">Google Play</span>
        </span>
      </span>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F3F6FA] text-[#0F172A]">
      {/* 1. Top Bar (Cal AI style — borderless, logo left, dead-center links, CTA right) */}
      <header className="sticky top-0 z-40 bg-[#F3F6FA]/90 backdrop-blur-md">
        <div className="mx-auto grid h-16 max-w-6xl grid-cols-2 items-center px-6 md:grid-cols-3">
          <Link
            href="/"
            className="inline-flex items-center justify-self-start"
          >
            <img
              src="/images/dot-logo.png"
              alt="DOT"
              className="h-6 w-auto"
            />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-8 justify-self-center text-sm font-medium text-[#475569] md:flex"
          >
            <a href="#features" className="transition-colors hover:text-[#0F172A]">
              Features
            </a>
            <a href="#roles" className="transition-colors hover:text-[#0F172A]">
              Roles
            </a>
            <a href="#download" className="transition-colors hover:text-[#0F172A]">
              Download
            </a>
          </nav>

          <a
            href="https://github.com/dotappofficial-maker/dot-website/releases/download/v1.0.0/DOT-v1.0.0.apk"
            download
            className="justify-self-end rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-2 sm:text-sm"
          >
            Get APK
          </a>
        </div>
      </header>

      <main className="flex-1 overflow-x-clip">
        {/* 2. Hero (Cal AI split layout — left copy + badges, right dual tilted phones) */}
        <section className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <DotGrid
              baseColor="#CBD5E1"
              activeColor="#0F172A"
              shape="circle"
              dotSize={5}
              gap={24}
              proximity={120}
              strength={0.7}
              bounce={0.5}
              tension={0.3}
              returnDuration={0.8}
              shockRadius={260}
              shockStrength={3}
              swell={0.6}
              stretch={0.35}
              glow={0.2}
              fade={0.65}
              opacity={0.45}
              intro={true}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-16 sm:pt-24">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="min-w-0 text-left lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#CBD5E1]/80 bg-white/70 py-1 pl-1.5 pr-3.5 text-xs font-medium text-[#0F172A] backdrop-blur-xs">
                <span className="flex -space-x-2">
                  <img
                    src="/images/avatar-1.jpg"
                    alt="Personal"
                    className="h-6 w-6 rounded-full object-cover ring-2 ring-white"
                  />
                  <img
                    src="/images/avatar-2.jpg"
                    alt="Coach"
                    className="h-6 w-6 rounded-full object-cover ring-2 ring-white"
                  />
                  <img
                    src="/images/avatar-3.jpg"
                    alt="Gym Owner"
                    className="h-6 w-6 rounded-full object-cover ring-2 ring-white"
                  />
                </span>
                <span>Built for Personal, Coaches, and Gym Owners</span>
              </div>

              <h1 className="mt-6 text-5xl font-bold tracking-[-0.04em] text-[#0F172A] sm:text-6xl">
                Meet DOT.
                <span className="block">Train. Fuel. Connect.</span>
              </h1>

              <p className="mt-5 max-w-lg text-base leading-relaxed text-[#475569] sm:text-lg">
                One app that adapts to you—sign in as Personal, Coach, or Gym
                Owner and see only what you need.
              </p>

              <StoreBadges />
            </div>

            <div className="min-w-0 lg:col-span-6">
              <HeroPhoneMockup />
            </div>
          </div>
          </div>
        </section>

        {/* 3 & 4. Segmented Role Toggle + 3 Minimal Pillars */}
        <RolePillars />

        {/* 5. Final CTA */}
        <section
          id="download"
          className="px-6 py-24 text-center sm:py-28"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0EA5E9]">
            Ready to begin
          </p>
          <h2 className="mt-3 text-4xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-5xl">
            Start today.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-balance text-sm leading-relaxed text-[#475569] sm:text-base">
            Train, fuel, and connect in one calm app built around your role.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3">
            <a
              href="https://github.com/dotappofficial-maker/dot-website/releases/download/v1.0.0/DOT-v1.0.0.apk"
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#0F172A] px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:opacity-95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-2"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-4 w-4 fill-current"
              >
                <path d="M12 16l-5-5h3V4h4v7h3l-5 5zm-7 2h14v2H5v-2z" />
              </svg>
              Download Android APK
            </a>
            <span className="text-xs text-[#64748B]">
              App Store &amp; Google Play coming soon
            </span>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Brand */}
            <div className="sm:col-span-2">
              <Link href="/" className="inline-flex items-center">
                <img
                  src="/images/dot-logo.png"
                  alt="DOT"
                  className="h-6 w-auto"
                />
              </Link>
              <p className="mt-4 max-w-md text-balance text-sm leading-relaxed text-[#64748B]">
                Workouts, nutrition, and coaching—built for Personal, Coaches,
                and Gym Owners. One app that adapts to your role.
              </p>
            </div>

            {/* Product */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
                Product
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
                <li>
                  <a
                    href="#features"
                    className="transition-colors hover:text-[#0F172A]"
                  >
                    Features
                  </a>
                </li>
                <li>
                  <a
                    href="#roles"
                    className="transition-colors hover:text-[#0F172A]"
                  >
                    Roles
                  </a>
                </li>
                <li>
                  <a
                    href="#download"
                    className="transition-colors hover:text-[#0F172A]"
                  >
                    Download
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
                Legal
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#64748B]">
                <li>
                  <Link
                    href="/privacy"
                    className="transition-colors hover:text-[#0F172A]"
                  >
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    href="/terms"
                    className="transition-colors hover:text-[#0F172A]"
                  >
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#E2E8F0] pt-6 text-xs text-[#64748B] sm:flex-row">
            <p>© 2027 DOT. All rights reserved.</p>
            <p>Built for Personal, Coaches &amp; Gym Owners.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
