"use client";

import { useState } from "react";

export function HeroPhoneMockup() {
  return (
    <div className="relative mx-auto flex w-full max-w-[620px] items-center justify-center py-6">
      {/* Left Phone — Trainer Home */}
      <div className="relative z-10 -mr-5 mt-6 aspect-[9/19] w-[118px] -rotate-6 rounded-[24px] bg-[#0F172A] p-1 shadow-xl ring-1 ring-black/15 transition-transform duration-300 hover:-translate-y-2 sm:-mr-8 sm:w-[185px] sm:rounded-[34px] sm:p-1.5">
        <div className="h-full w-full overflow-hidden rounded-[20px] bg-white sm:rounded-[28px]">
          <img
            src="/images/trainer-home.jpg"
            alt="DOT Coach home screen"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      {/* Center Phone — Member Home */}
      <div className="relative z-20 aspect-[9/19] w-[134px] rounded-[26px] bg-[#0F172A] p-1 shadow-2xl ring-1 ring-black/20 transition-transform duration-300 hover:-translate-y-2 sm:w-[205px] sm:rounded-[36px] sm:p-1.5">
        <div className="h-full w-full overflow-hidden rounded-[22px] bg-white sm:rounded-[30px]">
          <img
            src="/images/member-home.jpg"
            alt="DOT Personal home screen"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>

      {/* Right Phone — Owner Home */}
      <div className="relative z-10 -ml-5 mt-6 aspect-[9/19] w-[118px] rotate-6 rounded-[24px] bg-[#0F172A] p-1 shadow-xl ring-1 ring-black/15 transition-transform duration-300 hover:-translate-y-2 sm:-ml-8 sm:w-[185px] sm:rounded-[34px] sm:p-1.5">
        <div className="h-full w-full overflow-hidden rounded-[20px] bg-white sm:rounded-[28px]">
          <img
            src="/images/owner-home.jpg"
            alt="DOT Gym Owner home screen"
            className="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}

export function TrainVisual() {
  const [tab, setTab] = useState<"ai" | "builder">("ai");

  return (
    <div className="flex flex-col items-center">
      {/* Compact switcher so each screen is large and readable */}
      <div className="mb-5 inline-flex rounded-full border border-[#E2E8F0] bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setTab("ai")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "ai"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Build with AI
        </button>
        <button
          type="button"
          onClick={() => setTab("builder")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "builder"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Custom Builder
        </button>
      </div>

      {/* Large crisp phone with layered floating pop-out UI cards */}
      <div className="relative flex items-center justify-center px-6 py-4">
        {/* Main Phone */}
        <div className="relative z-10 aspect-[9/19] w-[235px] rounded-[36px] bg-[#0F172A] p-1.5 shadow-2xl ring-1 ring-black/15 sm:w-[265px] sm:rounded-[40px]">
          <div className="h-full w-full overflow-hidden rounded-[30px] bg-white sm:rounded-[34px]">
            <img
              src={
                tab === "ai"
                  ? "/images/train-ai.jpg"
                  : "/images/train-builder.jpg"
              }
              alt={
                tab === "ai"
                  ? "DOT Build with AI workout screen"
                  : "DOT Custom routine builder screen"
              }
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Floating Pop-out Card 1 — Top Right */}
        <div className="absolute -right-2 top-8 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-right-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
            {tab === "ai" ? "AI Split" : "Custom"}
          </p>
          <p className="text-xs font-bold text-[#0F172A]">
            {tab === "ai" ? "4 Days · 45m" : "Upper Push A"}
          </p>
        </div>

        {/* Floating Pop-out Card 2 — Bottom Left */}
        <div className="absolute -left-2 bottom-16 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-left-6">
          <p className="text-[10px] font-medium text-[#64748B]">
            {tab === "ai" ? "Equipment" : "Bench Press"}
          </p>
          <p className="font-mono text-xs font-bold text-[#0F172A]">
            {tab === "ai" ? "Full Gym" : "3 × 8–12 · 90s"}
          </p>
        </div>

        {/* Floating Pop-out Pill 3 — Bottom Right */}
        <div className="absolute -right-1 bottom-6 z-20 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-105 sm:-right-4">
          {tab === "ai" ? "Generate Split →" : "Save Routine ✓"}
        </div>
      </div>
    </div>
  );
}

export function FuelVisual() {
  const [tab, setTab] = useState<"scan" | "kitchen" | "plan">("scan");

  return (
    <div className="flex flex-col items-center">
      {/* Compact switcher */}
      <div className="mb-5 inline-flex rounded-full border border-[#E2E8F0] bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setTab("scan")}
          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            tab === "scan"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Scan Meal
        </button>
        <button
          type="button"
          onClick={() => setTab("kitchen")}
          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            tab === "kitchen"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          My Kitchen
        </button>
        <button
          type="button"
          onClick={() => setTab("plan")}
          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            tab === "plan"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Full-Day Plan
        </button>
      </div>

      {/* Large crisp phone with layered floating pop-out UI cards */}
      <div className="relative flex items-center justify-center px-6 py-4">
        <div className="relative z-10 aspect-[9/19] w-[235px] rounded-[36px] bg-[#0F172A] p-1.5 shadow-2xl ring-1 ring-black/15 sm:w-[265px] sm:rounded-[40px]">
          <div className="h-full w-full overflow-hidden rounded-[30px] bg-white sm:rounded-[34px]">
            <img
              src={
                tab === "scan"
                  ? "/images/fuel-scan.jpg"
                  : tab === "kitchen"
                    ? "/images/fuel-kitchen.jpg"
                    : "/images/fuel-plan.jpg"
              }
              alt={
                tab === "scan"
                  ? "DOT Scan Meal screen"
                  : tab === "kitchen"
                    ? "DOT My Kitchen screen"
                    : "DOT AI Full-Day Plan screen"
              }
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Floating Pop-out Card 1 — Top Right */}
        <div className="absolute -right-2 top-8 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-right-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F97316]">
            {tab === "scan" ? "Detected" : tab === "kitchen" ? "Pantry" : "AI Plan"}
          </p>
          <p className="text-xs font-bold text-[#0F172A]">
            {tab === "scan" ? "620 kcal" : tab === "kitchen" ? "8 Staples" : "2,950 kcal"}
          </p>
        </div>

        {/* Floating Pop-out Card 2 — Bottom Left */}
        <div className="absolute -left-2 bottom-16 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-left-6">
          <p className="text-[10px] font-medium text-[#64748B]">
            {tab === "scan" ? "Macros" : tab === "kitchen" ? "Meal Plan" : "Remaining"}
          </p>
          <p className="font-mono text-xs font-bold text-[#0F172A]">
            {tab === "scan" ? "44P · 58C · 22F" : tab === "kitchen" ? "Full-Day Ready" : "2,228 kcal left"}
          </p>
        </div>

        {/* Floating Pop-out Pill 3 — Bottom Right */}
        <div className="absolute -right-1 bottom-6 z-20 rounded-full bg-[#F97316] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-105 sm:-right-4">
          {tab === "scan" ? "Log Meal →" : tab === "kitchen" ? "Add to Plan ✓" : "Fill 3 Missing →"}
        </div>
      </div>
    </div>
  );
}

export function ConnectVisual() {
  const [tab, setTab] = useState<"pass" | "chat">("pass");

  return (
    <div className="flex flex-col items-center">
      {/* Compact switcher */}
      <div className="mb-5 inline-flex rounded-full border border-[#E2E8F0] bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setTab("pass")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "pass"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          QR Gym Pass
        </button>
        <button
          type="button"
          onClick={() => setTab("chat")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "chat"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Coach Chat
        </button>
      </div>

      {/* Large crisp phone with layered floating pop-out UI cards */}
      <div className="relative flex items-center justify-center px-6 py-4">
        <div className="relative z-10 aspect-[9/19] w-[235px] rounded-[36px] bg-[#0F172A] p-1.5 shadow-2xl ring-1 ring-black/15 sm:w-[265px] sm:rounded-[40px]">
          <div className="h-full w-full overflow-hidden rounded-[30px] bg-white sm:rounded-[34px]">
            <img
              src={
                tab === "pass"
                  ? "/images/connect-pass.jpg"
                  : "/images/connect-chat.jpg"
              }
              alt={
                tab === "pass"
                  ? "DOT QR Gym Pass screen"
                  : "DOT Coach Chat screen"
              }
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Floating Pop-out Card 1 — Top Right */}
        <div className="absolute -right-2 top-8 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-right-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
            {tab === "pass" ? "Oxegen Gym" : "Coach Alex"}
          </p>
          <p className="text-xs font-bold text-[#0F172A]">
            {tab === "pass" ? "Active Pass" : "Workout + Diet"}
          </p>
        </div>

        {/* Floating Pop-out Card 2 — Bottom Left */}
        <div className="absolute -left-2 bottom-16 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-left-6">
          <p className="text-[10px] font-medium text-[#64748B]">
            {tab === "pass" ? "Pass ID" : "1-Tap Setup"}
          </p>
          <p className="font-mono text-xs font-bold text-[#0F172A]">
            {tab === "pass" ? "DOT-P49A82X0" : "Push · 2,950 kcal"}
          </p>
        </div>

        {/* Floating Pop-out Pill 3 — Bottom Right */}
        <div className="absolute -right-1 bottom-6 z-20 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-105 sm:-right-4">
          {tab === "pass" ? "Scan QR →" : "Plan Added ✓"}
        </div>
      </div>
    </div>
  );
}

export function TrainerWorkoutsVisual() {
  const [tab, setTab] = useState<"plans" | "routine">("plans");

  return (
    <div className="flex flex-col items-center">
      <div className="mb-5 inline-flex rounded-full border border-[#E2E8F0] bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setTab("plans")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "plans"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Workouts
        </button>
        <button
          type="button"
          onClick={() => setTab("routine")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "routine"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          New Routine
        </button>
      </div>

      <div className="relative flex items-center justify-center px-6 py-4">
        <div className="relative z-10 aspect-[9/19] w-[235px] rounded-[36px] bg-[#0F172A] p-1.5 shadow-2xl ring-1 ring-black/15 sm:w-[265px] sm:rounded-[40px]">
          <div className="h-full w-full overflow-hidden rounded-[30px] bg-white sm:rounded-[34px]">
            <img
              src={
                tab === "plans"
                  ? "/images/trainer-plans.jpg"
                  : "/images/trainer-routine.jpg"
              }
              alt={
                tab === "plans"
                  ? "DOT Coach Workout Plans screen"
                  : "DOT Coach New Routine screen"
              }
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="absolute -right-2 top-8 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-right-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
            {tab === "plans" ? "Coach" : "Library"}
          </p>
          <p className="text-xs font-bold text-[#0F172A]">
            {tab === "plans" ? "Push · 3 exercises" : "Browse Library"}
          </p>
        </div>

        <div className="absolute -left-2 bottom-16 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-left-6">
          <p className="text-[10px] font-medium text-[#64748B]">
            {tab === "plans" ? "Schedule" : "Routine"}
          </p>
          <p className="font-mono text-xs font-bold text-[#0F172A]">
            {tab === "plans" ? "Mon · Wed · Fri" : "Upper Push A"}
          </p>
        </div>

        <div className="absolute -right-1 bottom-6 z-20 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-105 sm:-right-4">
          {tab === "plans" ? "+ New Routine" : "Save Routine ✓"}
        </div>
      </div>
    </div>
  );
}

export function TrainerDietVisual() {
  const [tab, setTab] = useState<"diet" | "food" | "client">("diet");

  return (
    <div className="flex flex-col items-center">
      <div className="mb-5 inline-flex rounded-full border border-[#E2E8F0] bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setTab("diet")}
          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            tab === "diet"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Diet Plan
        </button>
        <button
          type="button"
          onClick={() => setTab("food")}
          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            tab === "food"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Add Food
        </button>
        <button
          type="button"
          onClick={() => setTab("client")}
          className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            tab === "client"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Select Client
        </button>
      </div>

      <div className="relative flex items-center justify-center px-6 py-4">
        <div className="relative z-10 aspect-[9/19] w-[235px] rounded-[36px] bg-[#0F172A] p-1.5 shadow-2xl ring-1 ring-black/15 sm:w-[265px] sm:rounded-[40px]">
          <div className="h-full w-full overflow-hidden rounded-[30px] bg-white sm:rounded-[34px]">
            <img
              src={
                tab === "diet"
                  ? "/images/trainer-diet.jpg"
                  : tab === "food"
                    ? "/images/trainer-food.jpg"
                    : "/images/trainer-client.jpg"
              }
              alt={
                tab === "diet"
                  ? "DOT Coach New Diet Plan screen"
                  : tab === "food"
                    ? "DOT Coach Add Food screen"
                    : "DOT Coach Select Client screen"
              }
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="absolute -right-2 top-8 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-right-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F97316]">
            {tab === "diet" ? "Daily Macros" : tab === "food" ? "Breakfast" : "Client"}
          </p>
          <p className="text-xs font-bold text-[#0F172A]">
            {tab === "diet" ? "2,950 kcal" : tab === "food" ? "Whole Foods" : "Alex Rivera"}
          </p>
        </div>

        <div className="absolute -left-2 bottom-16 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-left-6">
          <p className="text-[10px] font-medium text-[#64748B]">
            {tab === "diet" ? "Split" : tab === "food" ? "Apple (1 Medium)" : "Goal"}
          </p>
          <p className="font-mono text-xs font-bold text-[#0F172A]">
            {tab === "diet" ? "112P · 441C · 82F" : tab === "food" ? "95 kcal · 25C" : "Build Muscle · 75 kg"}
          </p>
        </div>

        <div className="absolute -right-1 bottom-6 z-20 rounded-full bg-[#F97316] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-105 sm:-right-4">
          {tab === "diet" ? "Create Diet Plan" : tab === "food" ? "Done ✓" : "Assign ✓"}
        </div>
      </div>
    </div>
  );
}

export function TrainerChatVisual() {
  const [tab, setTab] = useState<"chat" | "messages">("chat");

  return (
    <div className="flex flex-col items-center">
      <div className="mb-5 inline-flex rounded-full border border-[#E2E8F0] bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setTab("chat")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "chat"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Client Chat
        </button>
        <button
          type="button"
          onClick={() => setTab("messages")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "messages"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Messages
        </button>
      </div>

      <div className="relative flex items-center justify-center px-6 py-4">
        <div className="relative z-10 aspect-[9/19] w-[235px] rounded-[36px] bg-[#0F172A] p-1.5 shadow-2xl ring-1 ring-black/15 sm:w-[265px] sm:rounded-[40px]">
          <div className="h-full w-full overflow-hidden rounded-[30px] bg-white sm:rounded-[34px]">
            <img
              src={
                tab === "chat"
                  ? "/images/trainer-chat.jpg"
                  : "/images/trainer-messages.jpg"
              }
              alt={
                tab === "chat"
                  ? "DOT Coach Client Chat screen"
                  : "DOT Coach Messages screen"
              }
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="absolute -right-2 top-8 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-right-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
            {tab === "chat" ? "Workout Plan" : "Inbox"}
          </p>
          <p className="text-xs font-bold text-[#0F172A]">
            {tab === "chat" ? "Push · Accepted ✓" : "Alex Rivera"}
          </p>
        </div>

        <div className="absolute -left-2 bottom-16 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-left-6">
          <p className="text-[10px] font-medium text-[#64748B]">
            {tab === "chat" ? "Diet A" : "Status"}
          </p>
          <p className="font-mono text-xs font-bold text-[#0F172A]">
            {tab === "chat" ? "2,950 kcal sent" : "Direct Thread"}
          </p>
        </div>

        <div className="absolute -right-1 bottom-6 z-20 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-105 sm:-right-4">
          {tab === "chat" ? "Forward →" : "Reply →"}
        </div>
      </div>
    </div>
  );
}

export function OwnerFloorVisual() {
  return (
    <div className="flex flex-col items-center">
      <div className="relative flex items-center justify-center px-6 py-4">
        <div className="relative z-10 aspect-[9/19] w-[235px] rounded-[36px] bg-[#0F172A] p-1.5 shadow-2xl ring-1 ring-black/15 sm:w-[265px] sm:rounded-[40px]">
          <div className="h-full w-full overflow-hidden rounded-[30px] bg-white sm:rounded-[34px]">
            <img
              src="/images/owner-floor.webp"
              alt="DOT Gym Owner Floor Dashboard screen"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="absolute -right-2 top-8 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-right-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F97316]">
            Gym Owner
          </p>
          <p className="text-xs font-bold text-[#0F172A]">DOT GYM</p>
        </div>

        <div className="absolute -left-2 bottom-16 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-left-6">
          <p className="text-[10px] font-medium text-[#64748B]">
            Membership Plans
          </p>
          <p className="font-mono text-xs font-bold text-[#0F172A]">
            Monthly · Annual
          </p>
        </div>

        <div className="absolute -right-1 bottom-6 z-20 rounded-full bg-[#F97316] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-105 sm:-right-4">
          Invite Code / QR
        </div>
      </div>
    </div>
  );
}

export function OwnerPeopleVisual() {
  const [tab, setTab] = useState<"people" | "member">("people");

  return (
    <div className="flex flex-col items-center">
      <div className="mb-5 inline-flex rounded-full border border-[#E2E8F0] bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setTab("people")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "people"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          People
        </button>
        <button
          type="button"
          onClick={() => setTab("member")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "member"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Member Details
        </button>
      </div>

      <div className="relative flex items-center justify-center px-6 py-4">
        <div className="relative z-10 aspect-[9/19] w-[235px] rounded-[36px] bg-[#0F172A] p-1.5 shadow-2xl ring-1 ring-black/15 sm:w-[265px] sm:rounded-[40px]">
          <div className="h-full w-full overflow-hidden rounded-[30px] bg-white sm:rounded-[34px]">
            <img
              src={
                tab === "people"
                  ? "/images/owner-people.webp"
                  : "/images/owner-member.webp"
              }
              alt={
                tab === "people"
                  ? "DOT Gym Owner People directory screen"
                  : "DOT Gym Owner Member Details screen"
              }
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="absolute -right-2 top-8 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-right-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#0EA5E9]">
            {tab === "people" ? "Directory" : "Pass ID"}
          </p>
          <p className="text-xs font-bold text-[#0F172A]">
            {tab === "people" ? "Members & Trainers" : "DOT-P49A82X0"}
          </p>
        </div>

        <div className="absolute -left-2 bottom-16 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-left-6">
          <p className="text-[10px] font-medium text-[#64748B]">
            {tab === "people" ? "Filter" : "Alex Rivera"}
          </p>
          <p className="font-mono text-xs font-bold text-[#0F172A]">
            {tab === "people" ? "All · Members · Trainers" : "No Plan Yet"}
          </p>
        </div>

        <div className="absolute -right-1 bottom-6 z-20 rounded-full bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-105 sm:-right-4">
          {tab === "people" ? "View Profile →" : "Send Fee Reminder"}
        </div>
      </div>
    </div>
  );
}

export function OwnerShopVisual() {
  const [tab, setTab] = useState<"orders" | "inventory">("orders");

  return (
    <div className="flex flex-col items-center">
      <div className="mb-5 inline-flex rounded-full border border-[#E2E8F0] bg-white p-1 shadow-xs">
        <button
          type="button"
          onClick={() => setTab("orders")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "orders"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Orders
        </button>
        <button
          type="button"
          onClick={() => setTab("inventory")}
          className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
            tab === "inventory"
              ? "bg-[#0F172A] text-white"
              : "text-[#475569] hover:text-[#0F172A]"
          }`}
        >
          Inventory
        </button>
      </div>

      <div className="relative flex items-center justify-center px-6 py-4">
        <div className="relative z-10 aspect-[9/19] w-[235px] rounded-[36px] bg-[#0F172A] p-1.5 shadow-2xl ring-1 ring-black/15 sm:w-[265px] sm:rounded-[40px]">
          <div className="h-full w-full overflow-hidden rounded-[30px] bg-white sm:rounded-[34px]">
            <img
              src={
                tab === "orders"
                  ? "/images/owner-orders.webp"
                  : "/images/owner-inventory.jpg"
              }
              alt={
                tab === "orders"
                  ? "DOT Gym Owner Pro Shop Orders screen"
                  : "DOT Gym Owner Pro Shop Inventory screen"
              }
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        <div className="absolute -right-2 top-8 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-right-6">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-[#F97316]">
            {tab === "orders" ? "Order #1042" : "Pro Shop"}
          </p>
          <p className="text-xs font-bold text-[#0F172A]">
            {tab === "orders" ? "₹5,498.00" : "4 Items In Stock"}
          </p>
        </div>

        <div className="absolute -left-2 bottom-16 z-20 rounded-2xl border border-[#E2E8F0] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-300 hover:-translate-y-1 sm:-left-6">
          <p className="text-[10px] font-medium text-[#64748B]">
            {tab === "orders" ? "Alex Rivera" : "Categories"}
          </p>
          <p className="font-mono text-xs font-bold text-[#0F172A]">
            {tab === "orders" ? "Ready for Pickup" : "Supplements · Gear"}
          </p>
        </div>

        <div className="absolute -right-1 bottom-6 z-20 rounded-full bg-[#F97316] px-4 py-2 text-xs font-semibold text-white shadow-xl transition-transform duration-300 hover:scale-105 sm:-right-4">
          {tab === "orders" ? "Pickup Ready ✓" : "+ Add Item"}
        </div>
      </div>
    </div>
  );
}
