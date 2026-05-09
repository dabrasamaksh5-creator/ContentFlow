// app/components/GeneratorForm.tsx
"use client";

import { useState } from "react";

type Props = {
  onGenerate: (params: {
    niche: string;
    audience: string;
    tone: string;
    interestLevel: string;
    otherNiche: string;
  }) => void;
  isLoading: boolean;
};

const NICHE_OPTIONS = [
  { value: "", label: "Select your niche", disabled: true },
  { value: "creator", label: "Creator" },
  { value: "cafe_restaurant", label: "Café/Restaurant" },
  { value: "salon_spa", label: "Salon/Spa" },
  { value: "fitness_coach", label: "Fitness/Coach" },
  { value: "education_tutor", label: "Education/Tutor" },
  { value: "ecommerce_product", label: "E-commerce/Product" },
  { value: "other", label: "Other" },
];

const TONE_OPTIONS = [
  { value: "Friendly", label: "Friendly" },
  { value: "Professional", label: "Professional" },
  { value: "Motivational", label: "Motivational" },
  { value: "Humorous", label: "Humorous" },
  { value: "Educational", label: "Educational" },
];

const AUDIENCE_STAGE_OPTIONS = [
  { value: "new", label: "New – just starting out" },
  { value: "growing", label: "Growing – have some followers" },
  { value: "established", label: "Established – active, engaged audience" },
];

export default function GeneratorForm({ onGenerate, isLoading }: Props) {
  const [niche, setNiche] = useState("");
  const [otherNiche, setOtherNiche] = useState("");
  const [audience, setAudience] = useState("");
  const [tone, setTone] = useState("Friendly");
  const [interestLevel, setInterestLevel] = useState("new");

  const [nicheOpen, setNicheOpen] = useState(false);
  const [toneOpen, setToneOpen] = useState(false);
  const [audienceStageOpen, setAudienceStageOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onGenerate({ niche, audience, tone, interestLevel, otherNiche });
  };

  const selectedNicheLabel =
    NICHE_OPTIONS.find((opt) => opt.value === niche)?.label ??
    "Select your niche";

  const selectedToneLabel =
    TONE_OPTIONS.find((opt) => opt.value === tone)?.label ?? "Select tone";

  const selectedAudienceStageLabel =
    AUDIENCE_STAGE_OPTIONS.find((opt) => opt.value === interestLevel)?.label ??
    "Select audience stage";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white rounded-[28px] p-4 md:p-6 border border-[#ece8f3] shadow-[0_8px_30px_rgba(15,23,42,0.04)]"
    >
      {/* Niche – custom rounded dropdown */}
      <div className="relative">
        <label className="block text-sm font-semibold mb-1 text-[#0f172a]">
          Choose your niche
        </label>

        <button
          type="button"
          onClick={() => {
            setNicheOpen((prev) => !prev);
            setToneOpen(false);
            setAudienceStageOpen(false);
          }}
          className="w-full h-10 md:h-11 flex items-center justify-between bg-white border border-[#e5e7eb] rounded-[16px] px-3 md:px-4 text-sm md:text-[15px] text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#8b5cf6] focus:ring-2 focus:ring-[rgba(139,92,246,0.18)] transition-all duration-150"
        >
          <span className={niche ? "text-[#0f172a]" : "text-[#94a3b8]"}>
            {selectedNicheLabel}
          </span>
          <svg
            className={`w-4 h-4 text-[#94a3b8] transform transition-transform duration-150 ${
              nicheOpen ? "rotate-180" : ""
            }`}
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>

        {nicheOpen && (
          <div className="absolute z-20 mt-1 w-full bg-white border border-[#e5e7eb] rounded-[16px] shadow-[0_10px_25px_rgba(15,23,42,0.12)] overflow-hidden">
            {NICHE_OPTIONS.map((opt) => (
              <button
                key={opt.value || "empty"}
                type="button"
                disabled={opt.disabled}
                onClick={() => {
                  if (opt.disabled) return;
                  setNiche(opt.value);
                  setNicheOpen(false);
                }}
                className={`w-full text-left px-3 md:px-4 py-2 text-sm md:text-[15px] transition-colors duration-100 ${
                  opt.disabled
                    ? "text-[#9ca3af] bg-[#f9fafb] cursor-default"
                    : opt.value === niche
                    ? "bg-[#f3e8ff] text-[#4b5563]"
                    : "text-[#0f172a] hover:bg-[#f9fafb]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Other niche text input */}
      {niche === "other" && (
        <div>
          <label className="block text-sm font-semibold mb-1 text-[#0f172a]">
            If you chose “Other”, describe your niche
          </label>
          <textarea
            className="w-full min-h-[80px] bg-white border border-[#e5e7eb] rounded-[16px] px-3 md:px-4 py-2 text-sm md:text-[15px] text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#8b5cf6] focus:ring-2 focus:ring-[rgba(139,92,246,0.18)] transition-all duration-150"
            value={otherNiche}
            onChange={(e) => setOtherNiche(e.target.value)}
            placeholder="Example: Instagram growth for Indian school students who like coding"
          />
        </div>
      )}

      {/* Audience */}
      <div>
        <label className="block text-sm font-semibold mb-1 text-[#0f172a]">
          Target audience
        </label>
        <input
          className="w-full h-10 md:h-11 bg-white border border-[#e5e7eb] rounded-[16px] px-3 md:px-4 text-sm md:text-[15px] text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#8b5cf6] focus:ring-2 focus:ring-[rgba(139,92,246,0.18)] transition-all duration-150"
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          placeholder="Who is this content for?"
        />
      </div>

      {/* Tone + Audience stage */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Tone – custom dropdown */}
        <div className="relative">
          <label className="block text-sm font-semibold mb-1 text-[#0f172a]">
            Tone
          </label>

          <button
            type="button"
            onClick={() => {
              setToneOpen((prev) => !prev);
              setNicheOpen(false);
              setAudienceStageOpen(false);
            }}
            className="w-full h-10 md:h-11 flex items-center justify-between bg-white border border-[#e5e7eb] rounded-[16px] px-3 md:px-4 text-sm md:text-[15px] text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#8b5cf6] focus:ring-2 focus:ring-[rgba(139,92,246,0.18)] transition-all duration-150"
          >
            <span className={tone ? "text-[#0f172a]" : "text-[#94a3b8]"}>
              {selectedToneLabel}
            </span>
            <svg
              className={`w-4 h-4 text-[#94a3b8] transform transition-transform duration-150 ${
                toneOpen ? "rotate-180" : ""
              }`}
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {toneOpen && (
            <div className="absolute z-20 mt-1 w-full bg-white border border-[#e5e7eb] rounded-[16px] shadow-[0_10px_25px_rgba(15,23,42,0.12)] overflow-hidden">
              {TONE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setTone(opt.value);
                    setToneOpen(false);
                  }}
                  className={`w-full text-left px-3 md:px-4 py-2 text-sm md:text-[15px] transition-colors duration-100 ${
                    opt.value === tone
                      ? "bg-[#f3e8ff] text-[#4b5563]"
                      : "text-[#0f172a] hover:bg-[#f9fafb]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Current audience stage – custom dropdown */}
        <div className="relative">
          <label className="block text-sm font-semibold mb-1 text-[#0f172a]">
            Current audience stage
          </label>

          <button
            type="button"
            onClick={() => {
              setAudienceStageOpen((prev) => !prev);
              setNicheOpen(false);
              setToneOpen(false);
            }}
            className="w-full h-10 md:h-11 flex items-center justify-between bg-white border border-[#e5e7eb] rounded-[16px] px-3 md:px-4 text-sm md:text-[15px] text-[#0f172a] placeholder:text-[#94a3b8] focus:outline-none focus:border-[#8b5cf6] focus:ring-2 focus:ring-[rgba(139,92,246,0.18)] transition-all duration-150"
          >
            <span
              className={interestLevel ? "text-[#0f172a]" : "text-[#94a3b8]"}
            >
              {selectedAudienceStageLabel}
            </span>
            <svg
              className={`w-4 h-4 text-[#94a3b8] transform transition-transform duration-150 ${
                audienceStageOpen ? "rotate-180" : ""
              }`}
              viewBox="0 0 20 20"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 7.5L10 12.5L15 7.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {audienceStageOpen && (
            <div className="absolute z-20 mt-1 w-full bg-white border border-[#e5e7eb] rounded-[16px] shadow-[0_10px_25px_rgba(15,23,42,0.12)] overflow-hidden">
              {AUDIENCE_STAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    setInterestLevel(opt.value);
                    setAudienceStageOpen(false);
                  }}
                  className={`w-full text-left px-3 md:px-4 py-2 text-sm md:text-[15px] transition-colors duration-100 ${
                    opt.value === interestLevel
                      ? "bg-[#f3e8ff] text-[#4b5563]"
                      : "text-[#0f172a] hover:bg-[#f9fafb]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Generate button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full h-10 md:h-11 rounded-[16px] bg-gradient-to-r from-[#8b5cf6] via-[#7c3aed] to-[#9333ea] text-xs md:text-sm font-semibold text-white shadow-[0_4px_16px_rgba(139,92,246,0.25)] transform transition-all duration-200 hover:-translate-y-[2px] hover:scale-[1.02] hover:shadow-[0_6px_20px_rgba(139,92,246,0.3)] disabled:opacity-55 disabled:cursor-not-allowed"
      >
        {isLoading ? "Generating..." : "Generate my free 3-day plan"}
      </button>
    </form>
  );
}