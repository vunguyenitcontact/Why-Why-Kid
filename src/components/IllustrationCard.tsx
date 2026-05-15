"use client";

import Image from "next/image";
import { useLanguage } from "@/context/LanguageContext";
import type { Topic } from "@/types/topic";
import type { Question } from "@/types/question";

interface IllustrationCardProps {
  question: Question;
  topic: Topic | undefined;
  /** Render hint — lets us pick a smaller corner radius / aspect on cards. */
  variant?: "hero" | "compact";
  /** Hint Next.js to prioritise above-the-fold images. */
  priority?: boolean;
}

/**
 * Renders the question's illustration:
 *  - If `imageUrl` is set, displays it via next/image with bilingual alt.
 *  - Otherwise renders a polished topic-themed CSS placeholder with the
 *    topic emoji, soft gradient, rounded corners, and decorative blobs.
 *
 * No external image services are called.
 */
export default function IllustrationCard({
  question,
  topic,
  variant = "hero",
  priority = false,
}: IllustrationCardProps) {
  const { mode } = useLanguage();

  const radiusClass =
    variant === "hero" ? "rounded-[var(--radius-kid-xl)]" : "rounded-[var(--radius-kid-lg)]";
  const aspectClass = variant === "hero" ? "aspect-[3/2]" : "aspect-[5/3]";

  /* ---------- Real image branch ---------- */
  if (question.imageUrl) {
    const altVi = question.imageAltVi ?? question.illustration.alt.vi;
    const altEn = question.imageAltEn ?? question.illustration.alt.en;
    const alt = mode === "en" ? altEn : altVi;
    return (
      <figure className={`relative w-full overflow-hidden shadow-md ${radiusClass} ${aspectClass} bg-[#F9FAFB]`}>
        <Image
          src={question.imageUrl}
          alt={alt}
          fill
          sizes="(max-width: 640px) 100vw, 600px"
          className="object-cover"
          priority={priority}
        />
        <figcaption className="sr-only">
          {altVi} · {altEn}
        </figcaption>
      </figure>
    );
  }

  /* ---------- Placeholder branch ---------- */
  const emoji = topic?.emoji ?? "✨";
  // Soft gradient: topic.backgroundColor → near-white. Topic accent for blobs.
  const bg = topic?.backgroundColor ?? "#FFF8F0";
  const accent = topic?.color ?? "#F97316";
  const topicNameVi = topic?.name.vi ?? "Khám phá";
  const topicNameEn = topic?.name.en ?? "Explore";

  const placeholderLabel =
    mode === "vi"
      ? `Hình minh hoạ — ${topicNameVi}`
      : mode === "en"
        ? `Illustration — ${topicNameEn}`
        : `Hình minh hoạ · Illustration — ${topicNameVi} / ${topicNameEn}`;

  const comingSoon =
    mode === "vi"
      ? "✨ Hình minh hoạ sắp có"
      : mode === "en"
        ? "✨ Illustration coming soon"
        : "✨ Hình minh hoạ sắp có · coming soon";

  return (
    <figure
      className={`relative w-full overflow-hidden shadow-md ${radiusClass} ${aspectClass}`}
      style={{
        background: `linear-gradient(135deg, ${bg} 0%, #FFFFFF 65%, ${bg} 100%)`,
      }}
      aria-label={placeholderLabel}
    >
      {/* Decorative blobs (CSS only, no external assets) */}
      <span
        aria-hidden="true"
        className="absolute -top-8 -left-8 w-40 h-40 rounded-full opacity-25 motion-safe:animate-pulse motion-reduce:animate-none"
        style={{ background: accent, animationDuration: "4s" }}
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-10 -right-6 w-44 h-44 rounded-full opacity-20"
        style={{ background: accent }}
      />
      <span
        aria-hidden="true"
        className="absolute top-6 right-10 w-12 h-12 rounded-full opacity-30"
        style={{ background: "#FFFFFF" }}
      />
      <span
        aria-hidden="true"
        className="absolute bottom-8 left-12 w-8 h-8 rounded-full opacity-40"
        style={{ background: "#FFFFFF" }}
      />

      {/* Centerpiece */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
        <div
          className="flex items-center justify-center rounded-full shadow-lg mb-3"
          style={{
            width: variant === "hero" ? 112 : 88,
            height: variant === "hero" ? 112 : 88,
            background: "rgba(255,255,255,0.85)",
            border: `3px solid ${accent}33`,
          }}
        >
          <span
            className={variant === "hero" ? "text-6xl" : "text-5xl"}
            aria-hidden="true"
          >
            {emoji}
          </span>
        </div>
        <p
          className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)] leading-tight"
          style={{ color: accent }}
        >
          {mode === "en" ? topicNameEn : topicNameVi}
        </p>
        {mode === "bilingual" && (
          <p className="text-xs mt-0.5 opacity-70" style={{ color: accent }}>
            {topicNameEn}
          </p>
        )}
        <p className="text-[11px] text-[#6B7280] mt-2 font-[family-name:var(--font-body)] italic">
          {comingSoon}
        </p>
      </div>
    </figure>
  );
}
