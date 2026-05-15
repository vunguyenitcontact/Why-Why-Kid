"use client";

import { useLanguage } from "@/context/LanguageContext";
import QuizCard from "@/components/quiz/QuizCard";
import SpeakButton from "@/components/SpeakButton";
import IllustrationCard from "@/components/IllustrationCard";
import type { Question } from "@/types/question";
import type { Topic } from "@/types/topic";
import type { BilingualText } from "@/types/common";

interface QuestionContentProps {
  question: Question;
  topic: Topic | undefined;
}

/** Renders bilingual text based on language mode */
function BText({
  text,
  viClass,
  enClass,
}: {
  text: BilingualText;
  viClass: string;
  enClass: string;
}) {
  const { showVi, showEn } = useLanguage();
  return (
    <>
      {showVi && <p className={viClass}>{text.vi}</p>}
      {showEn && <p className={enClass}>{text.en}</p>}
    </>
  );
}

/** Section heading that adapts labels to language mode */
function SectionHeading({ icon, vi, en, className }: { icon: string; vi: string; en: string; className: string }) {
  const { mode } = useLanguage();
  const label = mode === "vi" ? vi : mode === "en" ? en : `${vi} · ${en}`;
  return (
    <h2 className={className}>
      {icon} {label}
    </h2>
  );
}

/**
 * Renders 1 or 2 listen buttons depending on language mode.
 * - vi mode → Vietnamese only
 * - en mode → English only
 * - bilingual mode → both, side by side
 */
function ListenRow({
  vi,
  en,
  audioVi,
  audioEn,
  size = "md",
  className = "",
}: {
  vi: string;
  en: string;
  audioVi?: string;
  audioEn?: string;
  size?: "sm" | "md";
  className?: string;
}) {
  const { showVi, showEn } = useLanguage();
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {showVi && <SpeakButton text={vi} lang="vi-VN" audioUrl={audioVi} size={size} />}
      {showEn && <SpeakButton text={en} lang="en-US" audioUrl={audioEn} size={size} />}
    </div>
  );
}

export default function QuestionContent({ question, topic }: QuestionContentProps) {
  const { showVi, showEn, mode } = useLanguage();

  return (
    <>
      {/* Question Title + Illustration */}
      <section className="mb-6">
        {topic && (
          <span
            className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full text-white font-medium mb-3"
            style={{ backgroundColor: topic.color }}
          >
            {topic.emoji}{" "}
            {mode === "en" ? topic.name.en : mode === "vi" ? topic.name.vi : `${topic.name.vi} / ${topic.name.en}`}
          </span>
        )}
        {showVi && (
          <h1 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)] text-[#2D2D2D] leading-snug mb-1">
            {question.question.vi}
          </h1>
        )}
        {showEn && (
          <p className={`text-[length:var(--text-kid-base)] ${mode === "bilingual" ? "text-[#9CA3AF] italic" : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)] text-[#2D2D2D] leading-snug mb-1"}`}>
            {question.question.en}
          </p>
        )}
        {/* Listen-to-question buttons */}
        <ListenRow
          vi={question.question.vi}
          en={question.question.en}
          className="mt-3"
        />

        {/* Illustration */}
        <div className="mt-5">
          <IllustrationCard question={question} topic={topic} variant="hero" priority />
        </div>
      </section>

      {/* Explanation (short answer) */}
      <section
        className="bg-white rounded-[var(--radius-kid-lg)] p-5 shadow-md mb-4 border-l-4"
        style={{ borderColor: topic?.color || "#F97316" }}
      >
        <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
          <SectionHeading
            icon="💡"
            vi="Giải thích"
            en="Explanation"
            className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] flex items-center gap-2"
          />
          <ListenRow
            vi={question.explanation.vi}
            en={question.explanation.en}
            audioVi={question.audioVi}
            audioEn={question.audioEn}
          />
        </div>
        <BText
          text={question.explanation}
          viClass="text-[length:var(--text-kid-base)] text-[#374151] leading-relaxed mb-3 font-[family-name:var(--font-body)]"
          enClass={`text-[length:var(--text-kid-sm)] leading-relaxed font-[family-name:var(--font-body)] ${mode === "bilingual" ? "text-[#6B7280] italic" : "text-[length:var(--text-kid-base)] text-[#374151] mb-3"}`}
        />
      </section>

      {/* Story */}
      <section className="bg-[#FFF7ED] rounded-[var(--radius-kid-lg)] p-5 shadow-md mb-4">
        <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
          <SectionHeading
            icon="📖"
            vi="Câu chuyện"
            en="Story"
            className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#9A3412] flex items-center gap-2"
          />
          <ListenRow
            vi={question.story.vi}
            en={question.story.en}
            audioVi={question.storyAudioVi}
            audioEn={question.storyAudioEn}
          />
        </div>
        <BText
          text={question.story}
          viClass="text-[length:var(--text-kid-base)] text-[#78716C] leading-relaxed mb-3 font-[family-name:var(--font-body)]"
          enClass={`text-[length:var(--text-kid-sm)] leading-relaxed font-[family-name:var(--font-body)] ${mode === "bilingual" ? "text-[#A8A29E] italic" : "text-[length:var(--text-kid-base)] text-[#78716C] mb-3"}`}
        />
      </section>

      {/* Vocabulary */}
      {question.vocabulary.length > 0 && (
        <section className="mb-4">
          <SectionHeading
            icon="📝"
            vi="Từ vựng"
            en="Vocabulary"
            className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] mb-3 flex items-center gap-2"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {question.vocabulary.map((vocab) => (
              <div key={vocab.id} className="bg-white rounded-[var(--radius-kid)] p-4 shadow-sm border border-[#E5E7EB]">
                <div className="flex items-baseline gap-2 mb-1 flex-wrap">
                  {showVi && (
                    <span className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)]" style={{ color: topic?.color || "#F97316" }}>
                      {vocab.word.vi}
                    </span>
                  )}
                  {showEn && (
                    <span className={mode === "bilingual" ? "text-sm text-[#9CA3AF]" : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-base)]"} style={mode === "en" ? { color: topic?.color || "#F97316" } : undefined}>
                      {mode === "bilingual" ? `/ ${vocab.word.en}` : vocab.word.en}
                    </span>
                  )}
                </div>
                {showVi && <p className="text-sm text-[#6B7280] mb-1">{vocab.definition.vi}</p>}
                {showEn && <p className={`text-xs ${mode === "bilingual" ? "text-[#9CA3AF] italic" : "text-sm text-[#6B7280] mb-1"}`}>{vocab.definition.en}</p>}
                <div className="mt-2 pt-2 border-t border-[#F3F4F6]">
                  {showVi && <p className="text-xs text-[#78716C]">💬 {vocab.example.vi}</p>}
                  {showEn && <p className={`text-xs ${mode === "bilingual" ? "text-[#A8A29E] italic" : "text-[#78716C]"}`}>{mode !== "bilingual" ? "💬 " : ""}{vocab.example.en}</p>}
                </div>
                {/* Per-word listen buttons */}
                <ListenRow
                  vi={`${vocab.word.vi}. ${vocab.definition.vi}`}
                  en={`${vocab.word.en}. ${vocab.definition.en}`}
                  size="sm"
                  className="mt-2 pt-2 border-t border-[#F3F4F6]"
                />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Experiment */}
      {question.experiment && (
        <section className="bg-[#ECFDF5] rounded-[var(--radius-kid-lg)] p-5 shadow-md mb-4 border border-[#A7F3D0]">
          <SectionHeading
            icon="🧪"
            vi="Thí nghiệm"
            en="Experiment"
            className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#065F46] mb-3 flex items-center gap-2"
          />
          <BText
            text={question.experiment.title}
            viClass="text-[length:var(--text-kid-base)] font-bold text-[#047857] mb-2"
            enClass={`text-sm ${mode === "bilingual" ? "text-[#059669] italic mb-3" : "text-[length:var(--text-kid-base)] font-bold text-[#047857] mb-2"}`}
          />

          {/* Safety note */}
          <div className="bg-[#FEF3C7] rounded-[var(--radius-kid)] p-3 mb-4 flex items-start gap-2">
            <span className="text-lg flex-shrink-0">⚠️</span>
            <div>
              {showVi && <p className="text-sm font-medium text-[#92400E]">{question.experiment.safetyNote.vi}</p>}
              {showEn && <p className={`text-xs ${mode === "bilingual" ? "text-[#B45309] italic" : "text-sm font-medium text-[#92400E]"}`}>{question.experiment.safetyNote.en}</p>}
            </div>
          </div>

          {/* Materials */}
          <h3 className="font-bold text-sm text-[#065F46] mb-2">
            🛒 {mode === "vi" ? "Vật liệu:" : mode === "en" ? "Materials:" : "Vật liệu / Materials:"}
          </h3>
          <ul className="mb-4 space-y-1">
            {question.experiment.materials.map((m, i) => (
              <li key={i} className="text-sm text-[#374151] flex items-start gap-2">
                <span className="text-[#10B981]">•</span>
                <span>
                  {showVi && m.vi}
                  {mode === "bilingual" && <span className="text-[#9CA3AF] italic"> / {m.en}</span>}
                  {mode === "en" && m.en}
                </span>
              </li>
            ))}
          </ul>

          {/* Steps */}
          <h3 className="font-bold text-sm text-[#065F46] mb-2">
            📋 {mode === "vi" ? "Các bước:" : mode === "en" ? "Steps:" : "Các bước / Steps:"}
          </h3>
          <ol className="space-y-2 mb-4">
            {question.experiment.steps.map((s, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[#10B981] text-white text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  {showVi && <p className="text-sm text-[#374151]">{s.vi}</p>}
                  {showEn && <p className={`text-xs ${mode === "bilingual" ? "text-[#9CA3AF] italic" : "text-sm text-[#374151]"}`}>{s.en}</p>}
                </div>
              </li>
            ))}
          </ol>

          {/* What happens */}
          <div className="bg-white/60 rounded-[var(--radius-kid)] p-3">
            <h3 className="font-bold text-sm text-[#065F46] mb-1">
              🤔 {mode === "vi" ? "Điều gì xảy ra?" : mode === "en" ? "What happens?" : "Điều gì xảy ra? / What happens?"}
            </h3>
            {showVi && <p className="text-sm text-[#374151]">{question.experiment.whatHappens.vi}</p>}
            {showEn && <p className={`text-xs ${mode === "bilingual" ? "text-[#9CA3AF] italic mt-1" : "text-sm text-[#374151]"}`}>{question.experiment.whatHappens.en}</p>}
          </div>
        </section>
      )}

      {/* Quiz */}
      {question.quiz && (
        <QuizCard quiz={question.quiz} topicColor={topic?.color} />
      )}

      {/* Fun Fact */}
      <section className="bg-gradient-to-r from-[#FDF4FF] to-[#FAF5FF] rounded-[var(--radius-kid-lg)] p-5 shadow-md mb-6 border border-[#E9D5FF]">
        <div className="flex items-center justify-between gap-3 mb-3 flex-wrap">
          <SectionHeading
            icon="🤩"
            vi="Bạn biết không?"
            en="Fun Fact"
            className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#7C3AED] flex items-center gap-2"
          />
          <ListenRow vi={question.funFact.vi} en={question.funFact.en} />
        </div>
        <BText
          text={question.funFact}
          viClass="text-[length:var(--text-kid-base)] text-[#6D28D9] font-medium font-[family-name:var(--font-body)]"
          enClass={`text-[length:var(--text-kid-sm)] font-[family-name:var(--font-body)] ${mode === "bilingual" ? "text-[#8B5CF6] italic mt-2" : "text-[length:var(--text-kid-base)] text-[#6D28D9] font-medium"}`}
        />
      </section>
    </>
  );
}
