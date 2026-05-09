// app/page.tsx
"use client";

import { useState, useMemo } from "react";
import { signIn, signOut, useSession } from "next-auth/react"; // <-- add signOut, useSession
import GeneratorForm from "./components/GeneratorForm";

type GenerateParams = {
  niche: string;
  audience: string;
  tone: string;
  interestLevel: string;
  otherNiche: string;
};

type SelectedPlan = "7-day" | "30-day" | null;

export default function HomePage() {
  const { data: session, status } = useSession();
  // ...rest of your state (plan, isLoading, etc.)
  const [plan, setPlan] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showPricing, setShowPricing] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan>(null);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async (params: GenerateParams) => {
    setIsLoading(true);
    setPlan(null);
    setSelectedPlan(null);
    setCopied(false);

    try {
      const res = await fetch("/api/generate-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(params),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        setPlan(
          err?.error
            ? `Error: ${err.error}`
            : "Sorry, something went wrong while generating your plan."
        );
        setIsLoading(false);
        return;
      }

      const data = await res.json();
      console.log("API response:", data);
      setPlan(data.plan);
      setShowPricing(true);

      setTimeout(() => {
        const preview = document.getElementById("preview-section");
        if (preview) {
          preview.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 150);
    } catch {
      setPlan("Network error. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  // ---- NEW: split AI plan into Day 1 / Day 2 / Day 3 blocks ----
  const dayBlocks = useMemo(() => {
    if (!plan) return [];

    // Split by "Day 1", "Day 2", "Day 3"
    const parts = plan
      .split(/(?=Day\s+\d+)/g) // keep the "Day X" in each part
      .map((p) => p.trim())
      .filter(Boolean);

    // We only care about first 3 days
    return parts.slice(0, 3);
  }, [plan]);

  const upgradeButtonLabel =
    selectedPlan === "7-day"
      ? "UPGRADE TO 7-DAY PLAN"
      : selectedPlan === "30-day"
      ? "UPGRADE TO 30-DAY PLAN"
      : "UPGRADE";

  return (
    <div className="min-h-screen bg-[#f7f5fa]">
      {/* PREMIUM STICKY HEADER – full width */}
      <header className="sticky top-0 z-50 h-[72px] backdrop-blur-[14px] bg-[rgba(255,255,255,0.72)] border-b border-[rgba(229,231,235,0.7)]">
        <div className="max-w-[1280px] mx-auto h-full px-6 md:px-12 flex items-center justify-between">
          {/* Left: Sparkle Icon + Brand */}
          <div className="flex items-center gap-[12px]">
            <div className="w-[44px] h-[44px] rounded-[14px] bg-[#f3e8ff] flex items-center justify-center">
              <svg
                className="w-[22px] h-[22px] text-[#8b5cf6]"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M12 3L13.4 8.2L19 9.6L13.4 11L12 16.2L10.6 11L5 9.6L10.6 8.2L12 3Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 2.5L20.4 4.0L22.1 4.4L20.4 4.9L20 6.4L19.5 4.9L17.8 4.4L19.5 4.0L20 2.5Z"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.1 14L6.6 15.6L8.2 16.1L6.6 16.6L6.1 18.2L5.6 16.6L4 16.1L5.6 15.6L6.1 14Z"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            <div className="text-[18px] font-bold tracking-[-0.02em] text-[#0f172a]">
              <span>ContentFlow</span>
              <span className="text-[#8b5cf6]"> AI</span>
            </div>
          </div>

          <div className="flex items-center text-[15px] md:text-[16px] font-semibold">
  {session ? (
    <div className="flex items-center gap-3">
      {session.user?.image && (
        <img
          src={session.user.image}
          alt={session.user.name || "User avatar"}
          className="w-8 h-8 rounded-full border border-[#e5e7eb]"
        />
      )}
      <span className="text-sm text-[#64748b] max-w-[140px] truncate">
        {session.user?.name || session.user?.email}
      </span>
      <button
        className="text-[#8b5cf6] hover:text-[#7c3aed] text-sm font-medium"
        onClick={() => signOut()}
      >
        Log out
      </button>
    </div>
  ) : (
    <button
      className="text-[#8b5cf6] hover:text-[#7c3aed] transition-colors duration-200"
      onClick={() => signIn("google")}
    >
      Get started
    </button>
  )}
</div>
        </div>
      </header>

      {/* Global centered layout */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        {/* HERO SECTION */}
        <section className="pt-[110px] pb-[140px] text-center">
          <div className="inline-flex items-center gap-2 h-[42px] px-[18px] rounded-full bg-[#f3e8ff] border border-[#e9d5ff] mb-6">
            <span className="w-2 h-2 rounded-full bg-[#34d399]" />
            <span className="text-xs font-medium text-[#4b5563]">
              Turn your ideas into a content system
            </span>
          </div>

          <h1 className="mx-auto max-w-[900px] text-[40px] md:text-[64px] lg:text-[72px] leading-[0.95] font-extrabold tracking-[-0.06em] text-[#0f172a]">
            Generate a 30-day content plan in{" "}
            <span className="text-[#8b5cf6]">1 click.</span>
          </h1>

          <p className="mt-8 mx-auto max-w-[700px] text-[18px] md:text-[22px] leading-relaxed text-[#64748b]">
            ContentFlow AI creates post ideas, hooks and CTAs for your niche so
            you never run out of what to post.
          </p>

          <button
            className="mt-10 inline-flex items-center gap-2 h-[56px] md:h-[64px] px-8 md:px-10 rounded-full bg-gradient-to-r from-[#8b5cf6] via-[#7c3aed] to-[#9333ea] text-white text-[16px] md:text-[18px] font-semibold shadow-[0_12px_30px_rgba(139,92,246,0.25)] transform transition-all duration-200 hover:-translate-y-[2px] hover:scale-[1.02] hover:shadow-[0_16px_40px_rgba(139,92,246,0.3)]"
            onClick={() => {
              const el = document.getElementById("form-section");
              if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            Generate my free 3-day plan
            <span className="text-lg">↓</span>
          </button>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section className="pt-[96px] pb-[80px] text-center">
          <div className="text-[14px] font-bold tracking-[0.25em] uppercase text-[#14b8a6] mb-5">
            How it works
          </div>

          <h2 className="text-[32px] md:text-[40px] lg:text-[48px] font-extrabold tracking-[-0.04em] leading-[1.05] text-[#0f172a]">
            Three simple steps
          </h2>

          <div className="mt-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Step 1 */}
              <div className="bg-white border border-[#ece8f3] rounded-[28px] px-8 py-10 shadow-[0_4px_10px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(15,23,42,0.06)] hover:border-[#e9d5ff] flex flex-col items-center text-center">
                <div className="text-[#8b5cf6] mb-[18px]">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="5"
                      y="4"
                      width="14"
                      height="16"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M9 9H15"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9 13H15"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="text-[15px] font-bold text-[#14b8a6] mb-3">
                  Step 1
                </div>
                <h3 className="text-[24px] md:text-[26px] lg:text-[28px] font-bold tracking-[-0.02em] leading-snug text-[#0f172a] mb-4 max-w-[260px]">
                  Choose your niche
                </h3>
                <p className="text-[16px] md:text-[18px] leading-[1.7] text-[#64748b] max-w-[280px] mx-auto">
                  Tell ContentFlow AI who you create for and what you want to be
                  known for.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-white border border-[#ece8f3] rounded-[28px] px-8 py-10 shadow-[0_4px_10px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(15,23,42,0.06)] hover:border-[#e9d5ff] flex flex-col items-center text-center">
                <div className="text-[#8b5cf6] mb-[18px]">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 3L13.2 7.2L17.5 8.4L13.2 9.6L12 13.8L10.8 9.6L6.5 8.4L10.8 7.2L12 3Z"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M18.5 11L18.9 12.3L20.2 12.7L18.9 13.1L18.5 14.4L18.1 13.1L16.8 12.7L18.1 12.3L18.5 11Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="text-[15px] font-bold text-[#14b8a6] mb-3">
                  Step 2
                </div>
                <h3 className="text-[24px] md:text-[26px] lg:text-[28px] font-bold tracking-[-0.02em] leading-snug text-[#0f172a] mb-4 max-w-[260px]">
                  Let AI do the work
                </h3>
                <p className="text-[16px] md:text-[18px] leading-[1.7] text-[#64748b] max-w-[280px] mx-auto">
                  Pick your tone and audience, then hit generate. The AI builds
                  your entire content system.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-white border border-[#ece8f3] rounded-[28px] px-8 py-10 shadow-[0_4px_10px_rgba(15,23,42,0.03)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_12px_24px_rgba(15,23,42,0.06)] hover:border-[#e9d5ff] flex flex-col items-center text-center">
                <div className="text-[#8b5cf6] mb-[18px]">
                  <svg
                    className="w-6 h-6"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="4"
                      y="5"
                      width="16"
                      height="15"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="2"
                    />
                    <path
                      d="M9 3V7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M15 3V7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M4 10H20"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <rect
                      x="8"
                      y="12.5"
                      width="3"
                      height="3"
                      rx="0.75"
                      fill="currentColor"
                    />
                    <rect
                      x="13"
                      y="12.5"
                      width="3"
                      height="3"
                      rx="0.75"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="text-[15px] font-bold text-[#14b8a6] mb-3">
                  Step 3
                </div>
                <h3 className="text-[24px] md:text-[26px] lg:text-[28px] font-bold tracking-[-0.02em] leading-snug text-[#0f172a] mb-4 max-w-[260px]">
                  Get your content plan
                </h3>
                <p className="text-[16px] md:text-[18px] leading-[1.7] text-[#64748b] max-w-[280px] mx-auto">
                  Instantly get a mapped-out plan you can post, tweak, or plug
                  into your favorite tools.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FORM SECTION */}
        <section id="form-section" className="pb-[64px]">
          <div className="text-center mb-10 md:mb-12">
            <h2 className="text-[28px] md:text-[36px] lg:text-[40px] font-extrabold tracking-[-0.04em] text-[#0f172a]">
              Create your content plan
            </h2>
            <p className="mt-3 text-[14px] md:text-[16px] text-[#64748b]">
              Fill in the details and let AI do the rest.
            </p>
          </div>

          <div className="max-w-[640px] mx-auto space-y-7">
            <GeneratorForm onGenerate={handleGenerate} isLoading={isLoading} />
          </div>
        </section>

        {/* 3-DAY PREVIEW SECTION – AI PLAN IN 3 CARDS */}
        {plan && (
          <section id="preview-section" className="mt-[48px] pb-[48px]">
            <div className="max-w-[1200px] mx-auto px-4 md:px-8">
              {/* Top row: heading + copy button */}
              <div className="flex flex-col md:flex-row items-start justify-between gap-4">
                <div>
                  <h3 className="text-[22px] md:text-[26px] font-extrabold tracking-[-0.04em] leading-[1.15] text-[#0f172a]">
                    Your 3-day preview
                  </h3>
                  <p className="mt-2 text-[14px] md:text-[16px] leading-[1.5] text-[#64748b]">
                    This is the real 3-day plan AI generated for you.
                  </p>
                </div>
                <button
                  type="button"
                  className="inline-flex items-center gap-2 h-[44px] px-4 rounded-full bg-white border border-[#e5e7eb] shadow-[0_1px_4px_rgba(15,23,42,0.04)] text-[#0f172a] text-[14px] md:text-[15px] font-medium hover:bg-[#f9fafb] transition-all duration-200"
                  onClick={async () => {
                    if (!plan) return;
                    try {
                      await navigator.clipboard.writeText(plan);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 1500);
                    } catch {
                      // ignore
                    }
                  }}
                >
                  {copied ? (
                    <>
                      <svg
                        className="w-[16px] h-[16px] text-[#16a34a]"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M5 13L9 17L19 7"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="text-[#16a34a]">Copied</span>
                    </>
                  ) : (
                    <>
                      <svg
                        className="w-[16px] h-[16px]"
                        viewBox="0 0 24 24"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <rect
                          x="9"
                          y="9"
                          width="10"
                          height="11"
                          rx="2"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                        <rect
                          x="5"
                          y="4"
                          width="10"
                          height="11"
                          rx="2"
                          stroke="currentColor"
                          strokeWidth="2"
                        />
                      </svg>
                      <span>Copy 3-day plan</span>
                    </>
                  )}
                </button>
              </div>

              {/* Cards grid from AI dayBlocks */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
                {dayBlocks.map((dayText, index) => (
                  <div
                    key={index}
                    className="bg-white border border-[#ece8f3] rounded-[20px] p-4 md:p-5 shadow-[0_3px_10px_rgba(15,23,42,0.04)] transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_8px_18px_rgba(15,23,42,0.08)]"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-[12px] font-bold tracking-[0.08em] uppercase text-[#64748b]">
                        {`Day ${index + 1}`}
                      </span>
                    </div>
                    <div className="text-[13px] md:text-[14px] leading-[1.6] text-[#0f172a] whitespace-pre-wrap">
                      {dayText}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* COMPACT PREMIUM UPGRADE SECTION WITH SELECTABLE CARDS */}
        {showPricing && (
          <section className="pb-[96px]">
            <div className="mt-[40px] max-w-[1150px] mx-auto rounded-[28px] border border-[rgba(233,213,255,0.4)] bg-[linear-gradient(180deg,#faf7ff_0%,#f8f5fb_100%)] shadow-[0_8px_28px_rgba(139,92,246,0.05)] px-5 sm:px-8 md:px-[48px] py-[32px] md:py-[40px] text-center">
              <div className="inline-flex items-center h-[28px] px-3 rounded-full bg-[#f3e8ff] mb-5">
                <svg
                  className="w-[13px] h-[13px] text-[#8b5cf6] mr-2"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    x="6"
                    y="10"
                    width="12"
                    height="9"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M9 10V8C9 5.79 10.79 4 13 4C15.21 4 17 5.79 17 8V10"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-[13px] font-semibold text-[#8b5cf6]">
                  Premium
                </span>
              </div>

              <h3 className="text-[24px] md:text-[30px] lg:text-[36px] font-extrabold tracking-[-0.05em] leading-[1.1] text-[#0f172a]">
                Unlock your full content plan
              </h3>
              <p className="mt-3 text-[15px] md:text-[17px] lg:text-[18px] leading-[1.6] text-[#64748b]">
                Get more days, more ideas, more results.
              </p>

              <div className="mt-8 flex flex-col md:flex-row justify-center gap-5 md:gap-6 relative">
                {/* 7-Day Plan */}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPlan((prev) =>
                      prev === "7-day" ? null : "7-day"
                    )
                  }
                  className={`relative w-full md:w-[300px] rounded-[24px] px-6 py-7 shadow-[0_4px_16px_rgba(139,92,246,0.06)] flex flex-col items-center text-center transition-all duration-200 border-2 ${
                    selectedPlan === "7-day"
                      ? "bg-white border-[#8b5cf6] ring-2 ring-[#e9d5ff]"
                      : "bg-white border-[#d8b4fe] hover:border-[#c4a0fb]"
                  }`}
                >
                  <div className="text-[#8b5cf6] mb-3">
                    <svg
                      className="w-7 h-7"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="4"
                        y="5"
                        width="16"
                        height="15"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M9 3V7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M15 3V7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M4 10H20"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div className="text-[20px] font-bold text-[#0f172a]">
                    7-Day Plan
                  </div>
                  <div className="mt-[10px] mb-3 text-[28px] md:text-[34px] font-extrabold tracking-[-0.05em] text-[#7c3aed]">
                    ₹149
                  </div>
                  <p className="text-[14px] md:text-[16px] leading-[1.6] text-[#64748b]">
                    One week of ideas, hooks and CTAs for your niche.
                  </p>
                </button>

                {/* 30-Day Plan – popular */}
                <button
                  type="button"
                  onClick={() =>
                    setSelectedPlan((prev) =>
                      prev === "30-day" ? null : "30-day"
                    )
                  }
                  className={`relative w-full md:w-[300px] rounded-[24px] px-6 py-7 shadow-[0_4px_16px_rgba(139,92,246,0.06)] flex flex-col items-center text-center transition-all duration-200 border-2 ${
                    selectedPlan === "30-day"
                      ? "bg-white border-[#8b5cf6] ring-2 ring-[#e9d5ff]"
                      : "bg-white border-[#d8b4fe] hover:border-[#c4a0fb]"
                  }`}
                >
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <div className="h-[24px] px-[12px] rounded-full bg-[#8b5cf6] flex items-center justify-center">
                      <span className="text-[11px] font-bold tracking-[0.08em] uppercase text-white">
                        Most popular
                      </span>
                    </div>
                  </div>

                  <div className="text-[#8b5cf6] mb-3 mt-1">
                    <svg
                      className="w-7 h-7"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="4"
                        y="5"
                        width="16"
                        height="15"
                        rx="2"
                        stroke="currentColor"
                        strokeWidth="2"
                      />
                      <path
                        d="M9 3V7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M15 3V7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M4 10H20"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div className="text-[20px] font-bold text-[#0f172a]">
                    30-Day Plan
                  </div>
                  <div className="mt-[10px] mb-3 text-[28px] md:text-[34px] font-extrabold tracking-[-0.05em] text-[#7c3aed]">
                    ₹349
                  </div>
                  <p className="text-[14px] md:text-[16px] leading-[1.6] text-[#64748b]">
                    A full month of content mapped out so you can stay
                    consistent.
                  </p>
                </button>
              </div>

              <div className="mt-8">
                <button className="inline-flex items-center justify-center h-[48px] md:h-[52px] px-6 md:px-[26px] rounded-full bg-gradient-to-r from-[#8b5cf6] to-[#7c3aed] text-white text-[15px] md:text-[18px] font-bold shadow-[0_8px_22px_rgba(139,92,246,0.22)] transform transition-all duration-200 hover:-translate-y-[2px] hover:shadow-[0_12px_28px_rgba(139,92,246,0.3)]">
                  {upgradeButtonLabel}
                  <span className="ml-2 text-[18px]">↗</span>
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}