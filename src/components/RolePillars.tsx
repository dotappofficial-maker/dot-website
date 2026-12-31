"use client";

import { useState } from "react";
import {
  ConnectVisual,
  FuelVisual,
  OwnerFloorVisual,
  OwnerPeopleVisual,
  OwnerShopVisual,
  TrainVisual,
  TrainerChatVisual,
  TrainerDietVisual,
  TrainerWorkoutsVisual,
} from "@/components/PhoneMockups";

type RoleKey = "member" | "trainer" | "owner";

const ROLE_DATA: Record<
  RoleKey,
  {
    label: string;
    subtitle: string;
    pillars: Array<{
      eyebrow: string;
      accent: "blue" | "orange";
      title: string;
      description: string;
      visual:
        | "train"
        | "fuel"
        | "connect"
        | "trainer-workouts"
        | "trainer-diet"
        | "trainer-chat"
        | "owner-floor"
        | "owner-people"
        | "owner-shop"
        | "card";
      cardBadge?: string;
      cardTitle?: string;
      cardRight?: string;
      cardRows?: Array<{ left: string; middle: string; right: string }>;
    }>;
  }
> = {
  member: {
    label: "Personal",
    subtitle: "Only your workouts, meal scans, and gym QR pass—zero clutter.",
    pillars: [
      {
        eyebrow: "Train",
        accent: "blue",
        title: "AI workouts or build your own.",
        description:
          "Generate a full split in one tap or customize every set, rep, and rest timer—even offline.",
        visual: "train",
      },
      {
        eyebrow: "Fuel",
        accent: "orange",
        title: "Scan meals. Plan your kitchen.",
        description:
          "Point your camera to log macros in seconds and keep your pantry aligned with your goals.",
        visual: "fuel",
      },
      {
        eyebrow: "Connect",
        accent: "blue",
        title: "Your coach and gym, built in.",
        description:
          "Walk in with your QR pass and stay in sync with your coach between sessions.",
        visual: "connect",
      },
    ],
  },
  trainer: {
    label: "Coach",
    subtitle: "Only your clients, their workout & diet plans, and coach chat.",
    pillars: [
      {
        eyebrow: "Workouts",
        accent: "blue",
        title: "Build routines in minutes.",
        description:
          "Create custom splits, browse the movement library, and assign workouts to any client.",
        visual: "trainer-workouts",
      },
      {
        eyebrow: "Diet Plans",
        accent: "orange",
        title: "Dial in macros and meals.",
        description:
          "Set calorie targets, pick whole foods for each meal, and tailor plans per client.",
        visual: "trainer-diet",
      },
      {
        eyebrow: "Coach Chat",
        accent: "blue",
        title: "Send plans in one tap.",
        description:
          "Forward workout and diet plans directly in chat so clients can accept and start immediately.",
        visual: "trainer-chat",
      },
    ],
  },
  owner: {
    label: "Gym Owner",
    subtitle: "Only floor invites, your people directory, and pro shop.",
    pillars: [
      {
        eyebrow: "Floor & Invites",
        accent: "orange",
        title: "Run your gym from one screen.",
        description:
          "Share your invite code or QR, set membership plans, and post announcements for your gym.",
        visual: "owner-floor",
      },
      {
        eyebrow: "People",
        accent: "blue",
        title: "Every client and coach, organized.",
        description:
          "Filter people, view pass IDs, and send fee reminders in one tap.",
        visual: "owner-people",
      },
      {
        eyebrow: "Pro Shop",
        accent: "orange",
        title: "Sell supplements and gear.",
        description:
          "Track pickup orders and manage in-stock inventory right from your phone.",
        visual: "owner-shop",
      },
    ],
  },
};

function RoleFeatureCard({
  accent,
  badge,
  title,
  right,
  rows,
}: {
  accent: "blue" | "orange";
  badge: string;
  title: string;
  right: string;
  rows: Array<{ left: string; middle: string; right: string }>;
}) {
  const accentText = accent === "orange" ? "text-[#F97316]" : "text-[#0EA5E9]";
  return (
    <div className="rounded-3xl border border-[#E2E8F0] bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
        <div>
          <span
            className={`text-xs font-semibold uppercase tracking-wider ${accentText}`}
          >
            {badge}
          </span>
          <h3 className="mt-0.5 text-lg font-bold tracking-tight text-[#0F172A]">
            {title}
          </h3>
        </div>
        <span className="rounded-full bg-[#F3F6FA] px-3 py-1 text-xs font-medium text-[#475569]">
          {right}
        </span>
      </div>

      <div className="mt-4 space-y-2.5 text-sm">
        {rows.map((row) => (
          <div
            key={row.left + row.middle}
            className="flex items-center justify-between rounded-xl bg-[#F3F6FA] px-3.5 py-3"
          >
            <span className="font-medium text-[#475569]">{row.left}</span>
            <span className="font-semibold text-[#0F172A]">{row.middle}</span>
            <span className={`text-xs font-semibold ${accentText}`}>
              {row.right}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function RolePillars() {
  const [active, setActive] = useState<RoleKey>("member");
  const current = ROLE_DATA[active];

  return (
    <section id="roles" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Segmented Pill Toggle */}
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#0EA5E9]">
            Your account, your view
          </p>
          <p className="mt-2 text-sm text-[#64748B]">
            Choose your role at sign-up. DOT adapts to show only what you need.
          </p>

          <div
            role="tablist"
            aria-label="Choose your role"
            className="mt-6 inline-flex items-center rounded-full border border-[#E2E8F0] bg-white p-1 shadow-xs"
          >
            {(["trainer", "member", "owner"] as RoleKey[]).map((key) => {
              const isSelected = active === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(key)}
                  className={`cursor-pointer rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? "bg-[#0F172A] text-white"
                      : "text-[#475569] hover:text-[#0F172A]"
                  }`}
                >
                  {ROLE_DATA[key].label}
                </button>
              );
            })}
          </div>

          <p className="mt-5 text-base font-medium text-[#0F172A]">
            {current.subtitle}
          </p>
        </div>

        {/* 3 Minimal Pillars for the selected role */}
        <div id="features" className="mt-20 scroll-mt-24 space-y-24 sm:space-y-32">
          {current.pillars.map((pillar, index) => {
            const isFlipped = index % 2 === 1;
            const eyebrowColor =
              pillar.accent === "orange" ? "text-[#F97316]" : "text-[#0EA5E9]";

            return (
              <div
                key={`${active}-${pillar.eyebrow}`}
                className="animate-fade-up grid items-center gap-12 md:grid-cols-2 md:gap-16"
              >
                <div className={isFlipped ? "md:order-2" : ""}>
                  <p
                    className={`text-xs font-semibold uppercase tracking-widest ${eyebrowColor}`}
                  >
                    {pillar.eyebrow}
                  </p>
                  <h2 className="mt-3 text-3xl font-bold tracking-[-0.03em] text-[#0F172A] sm:text-4xl">
                    {pillar.title}
                  </h2>
                  <p className="mt-3 text-base text-[#475569]">
                    {pillar.description}
                  </p>
                </div>

                <div className={isFlipped ? "md:order-1" : ""}>
                  {pillar.visual === "train" && <TrainVisual />}
                  {pillar.visual === "fuel" && <FuelVisual />}
                  {pillar.visual === "connect" && <ConnectVisual />}
                  {pillar.visual === "trainer-workouts" && (
                    <TrainerWorkoutsVisual />
                  )}
                  {pillar.visual === "trainer-diet" && <TrainerDietVisual />}
                  {pillar.visual === "trainer-chat" && <TrainerChatVisual />}
                  {pillar.visual === "owner-floor" && <OwnerFloorVisual />}
                  {pillar.visual === "owner-people" && <OwnerPeopleVisual />}
                  {pillar.visual === "owner-shop" && <OwnerShopVisual />}
                  {pillar.visual === "card" && (
                    <RoleFeatureCard
                      accent={pillar.accent}
                      badge={pillar.cardBadge ?? ""}
                      title={pillar.cardTitle ?? ""}
                      right={pillar.cardRight ?? ""}
                      rows={pillar.cardRows ?? []}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
