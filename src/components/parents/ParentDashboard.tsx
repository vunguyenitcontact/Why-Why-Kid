"use client";

import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

/** Mock data — no real tracking, no persistence. */
const MOCK_STATS = {
  questionsLearned: 12,
  quizzesCompleted: 5,
  favoriteTopic: { vi: "Vũ trụ", en: "Space", emoji: "🚀", color: "#6366F1" },
  newWords: 18,
};

/** Static 7-day learning summary. true = the child completed at least one question that day. */
const MOCK_WEEK: { vi: string; en: string; done: boolean; minutes: number }[] = [
  { vi: "T2", en: "Mon", done: true, minutes: 8 },
  { vi: "T3", en: "Tue", done: true, minutes: 12 },
  { vi: "T4", en: "Wed", done: true, minutes: 6 },
  { vi: "T5", en: "Thu", done: false, minutes: 0 },
  { vi: "T6", en: "Fri", done: true, minutes: 10 },
  { vi: "T7", en: "Sat", done: true, minutes: 14 },
  { vi: "CN", en: "Sun", done: false, minutes: 0 },
];

const TRUST_ITEMS: { vi: string; en: string; emoji: string }[] = [
  { vi: "Nội dung được chọn lọc", en: "Curated content", emoji: "📚" },
  { vi: "Giải thích an toàn cho trẻ", en: "Child-safe explanations", emoji: "🛡️" },
  { vi: "Học song ngữ", en: "Bilingual learning", emoji: "🌏" },
  { vi: "Không có AI chat tự do trong MVP", en: "No open-ended AI chat in MVP", emoji: "🚫" },
];

export default function ParentDashboard() {
  const { showVi, showEn, mode } = useLanguage();

  function label(vi: string, en: string): string {
    if (mode === "vi") return vi;
    if (mode === "en") return en;
    return `${vi} · ${en}`;
  }

  const completedDays = MOCK_WEEK.filter((d) => d.done).length;
  const maxMinutes = Math.max(...MOCK_WEEK.map((d) => d.minutes), 1);

  return (
    <>
      {/* Page header */}
      <section className="mb-8 text-center">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-[#FDF4FF] border border-[#E9D5FF] mb-3">
          <span className="text-3xl" aria-hidden="true">👨‍👩‍👧</span>
        </div>
        {showVi && (
          <h1 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)] text-[#2D2D2D] leading-snug">
            Bảng theo dõi của phụ huynh
          </h1>
        )}
        {showEn && (
          <p
            className={
              mode === "bilingual"
                ? "text-[length:var(--text-kid-base)] text-[#6B7280] mt-1 font-[family-name:var(--font-body)]"
                : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-2xl)] text-[#2D2D2D] leading-snug"
            }
          >
            Parent Dashboard
          </p>
        )}
        <p className="text-xs text-[#9CA3AF] mt-3 max-w-md mx-auto font-[family-name:var(--font-body)] italic">
          {label(
            "Số liệu minh hoạ — chưa kết nối tài khoản thật.",
            "Sample data — no real account tracking yet.",
          )}
        </p>
      </section>

      {/* Stat cards */}
      <section className="mb-8">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {/* Questions learned */}
          <div className="bg-white rounded-[var(--radius-kid-lg)] p-4 shadow-sm border border-[#FFEDD5]">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl" aria-hidden="true">❓</span>
              <span className="font-[family-name:var(--font-display)] font-bold text-3xl text-[#F97316]">
                {MOCK_STATS.questionsLearned}
              </span>
            </div>
            {showVi && (
              <p className="text-[length:var(--text-kid-sm)] text-[#374151] font-[family-name:var(--font-body)] font-medium leading-snug">
                câu hỏi đã học
              </p>
            )}
            {showEn && (
              <p
                className={
                  mode === "bilingual"
                    ? "text-xs text-[#9CA3AF] mt-0.5 italic"
                    : "text-[length:var(--text-kid-sm)] text-[#374151] font-medium"
                }
              >
                questions learned
              </p>
            )}
          </div>

          {/* Quizzes completed */}
          <div className="bg-white rounded-[var(--radius-kid-lg)] p-4 shadow-sm border border-[#DBEAFE]">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl" aria-hidden="true">🎯</span>
              <span className="font-[family-name:var(--font-display)] font-bold text-3xl text-[#2563EB]">
                {MOCK_STATS.quizzesCompleted}
              </span>
            </div>
            {showVi && (
              <p className="text-[length:var(--text-kid-sm)] text-[#374151] font-[family-name:var(--font-body)] font-medium leading-snug">
                quiz hoàn thành
              </p>
            )}
            {showEn && (
              <p
                className={
                  mode === "bilingual"
                    ? "text-xs text-[#9CA3AF] mt-0.5 italic"
                    : "text-[length:var(--text-kid-sm)] text-[#374151] font-medium"
                }
              >
                quizzes completed
              </p>
            )}
          </div>

          {/* Favorite topic */}
          <div className="bg-white rounded-[var(--radius-kid-lg)] p-4 shadow-sm border border-[#E9D5FF]">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl" aria-hidden="true">{MOCK_STATS.favoriteTopic.emoji}</span>
              <span
                className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] leading-tight"
                style={{ color: MOCK_STATS.favoriteTopic.color }}
              >
                {mode === "en"
                  ? MOCK_STATS.favoriteTopic.en
                  : MOCK_STATS.favoriteTopic.vi}
              </span>
            </div>
            {showVi && (
              <p className="text-[length:var(--text-kid-sm)] text-[#374151] font-[family-name:var(--font-body)] font-medium leading-snug">
                Chủ đề yêu thích
              </p>
            )}
            {showEn && (
              <p
                className={
                  mode === "bilingual"
                    ? "text-xs text-[#9CA3AF] mt-0.5 italic"
                    : "text-[length:var(--text-kid-sm)] text-[#374151] font-medium"
                }
              >
                Favorite topic
              </p>
            )}
          </div>

          {/* New words */}
          <div className="bg-white rounded-[var(--radius-kid-lg)] p-4 shadow-sm border border-[#D1FAE5]">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl" aria-hidden="true">📖</span>
              <span className="font-[family-name:var(--font-display)] font-bold text-3xl text-[#059669]">
                {MOCK_STATS.newWords}
              </span>
            </div>
            {showVi && (
              <p className="text-[length:var(--text-kid-sm)] text-[#374151] font-[family-name:var(--font-body)] font-medium leading-snug">
                từ vựng mới
              </p>
            )}
            {showEn && (
              <p
                className={
                  mode === "bilingual"
                    ? "text-xs text-[#9CA3AF] mt-0.5 italic"
                    : "text-[length:var(--text-kid-sm)] text-[#374151] font-medium"
                }
              >
                new words
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Weekly learning summary */}
      <section className="mb-8 bg-white rounded-[var(--radius-kid-lg)] p-5 shadow-sm border border-[#E5E7EB]">
        <div className="flex items-center justify-between mb-4 gap-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl" aria-hidden="true">📊</span>
            <div>
              {showVi && (
                <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] leading-tight">
                  Tuần học vừa qua
                </h2>
              )}
              {showEn && (
                <p
                  className={
                    mode === "bilingual"
                      ? "text-xs text-[#9CA3AF] font-[family-name:var(--font-body)]"
                      : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] leading-tight"
                  }
                >
                  This week of learning
                </p>
              )}
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full bg-[#ECFDF5] text-[#047857] font-semibold whitespace-nowrap">
            {completedDays}/7 {label("ngày", "days")}
          </span>
        </div>

        {/* Bar chart */}
        <div className="flex items-end justify-between gap-1.5 sm:gap-2 h-28 mb-2">
          {MOCK_WEEK.map((d, i) => {
            const heightPct = d.done ? Math.max(20, (d.minutes / maxMinutes) * 100) : 6;
            const dayLabel = mode === "en" ? d.en : d.vi;
            return (
              <div key={i} className="flex flex-col items-center justify-end gap-1.5 flex-1 h-full">
                <span className="text-[10px] font-semibold text-[#6B7280]" aria-hidden="true">
                  {d.done ? `${d.minutes}m` : ""}
                </span>
                <div
                  className={`w-full rounded-t-lg transition-all duration-300 ${
                    d.done
                      ? "bg-gradient-to-t from-[#10B981] to-[#34D399]"
                      : "bg-[#F3F4F6] border border-dashed border-[#D1D5DB]"
                  }`}
                  style={{ height: `${heightPct}%` }}
                  aria-label={`${dayLabel}: ${
                    d.done
                      ? label(`${d.minutes} phút học`, `${d.minutes} minutes learned`)
                      : label("chưa học", "not yet")
                  }`}
                />
              </div>
            );
          })}
        </div>
        <div className="flex items-center justify-between gap-1.5 sm:gap-2">
          {MOCK_WEEK.map((d, i) => (
            <span
              key={i}
              className="text-[11px] text-[#6B7280] font-semibold flex-1 text-center"
            >
              {mode === "en" ? d.en : d.vi}
            </span>
          ))}
        </div>
      </section>

      {/* Suggested offline activity */}
      <section className="mb-8 bg-gradient-to-br from-[#ECFDF5] to-[#D1FAE5] rounded-[var(--radius-kid-lg)] p-5 shadow-sm border border-[#A7F3D0]">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl" aria-hidden="true">🌿</span>
          <div>
            {showVi && (
              <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#065F46] leading-tight">
                Hoạt động cùng con tuần này
              </h2>
            )}
            {showEn && (
              <p
                className={
                  mode === "bilingual"
                    ? "text-xs text-[#047857] font-[family-name:var(--font-body)]"
                    : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#065F46] leading-tight"
                }
              >
                Try this together this week
              </p>
            )}
          </div>
        </div>

        {showVi && (
          <p className="text-[length:var(--text-kid-base)] text-[#064E3B] font-[family-name:var(--font-body)] leading-relaxed">
            Tuần này con học về thiên nhiên. Hãy cùng con quan sát một chiếc lá và nói về màu sắc, hình dạng, và gân lá.
          </p>
        )}
        {showEn && (
          <p
            className={`font-[family-name:var(--font-body)] leading-relaxed ${
              mode === "bilingual"
                ? "text-[length:var(--text-kid-sm)] text-[#047857] italic mt-2"
                : "text-[length:var(--text-kid-base)] text-[#064E3B]"
            }`}
          >
            This week your child learned about nature. Try observing a leaf together and talk about its color, shape, and veins.
          </p>
        )}
      </section>

      {/* Parent trust section */}
      <section className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <span className="text-2xl" aria-hidden="true">💛</span>
          <div>
            {showVi && (
              <h2 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] leading-tight">
                Vì sao phụ huynh tin tưởng
              </h2>
            )}
            {showEn && (
              <p
                className={
                  mode === "bilingual"
                    ? "text-xs text-[#9CA3AF] font-[family-name:var(--font-body)]"
                    : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#2D2D2D] leading-tight"
                }
              >
                Why parents trust this app
              </p>
            )}
          </div>
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {TRUST_ITEMS.map((item) => (
            <li
              key={item.en}
              className="flex items-start gap-3 bg-white rounded-[var(--radius-kid-lg)] p-4 shadow-sm border border-[#E5E7EB]"
            >
              <span className="text-2xl shrink-0" aria-hidden="true">{item.emoji}</span>
              <div className="min-w-0">
                {showVi && (
                  <p className="font-[family-name:var(--font-display)] font-semibold text-[length:var(--text-kid-base)] text-[#2D2D2D] leading-snug">
                    {item.vi}
                  </p>
                )}
                {showEn && (
                  <p
                    className={`font-[family-name:var(--font-body)] leading-snug ${
                      mode === "bilingual"
                        ? "text-xs text-[#6B7280] italic mt-0.5"
                        : "font-[family-name:var(--font-display)] font-semibold text-[length:var(--text-kid-base)] text-[#2D2D2D]"
                    }`}
                  >
                    {item.en}
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* CTA */}
      <section className="mb-6 text-center bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] rounded-[var(--radius-kid-xl)] p-6 shadow-sm border border-[#FDBA74]/30">
        <span className="text-3xl block mb-2" aria-hidden="true">✨</span>
        {showVi && (
          <p className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#7C2D12] mb-1">
            Sẵn sàng cho câu hỏi hôm nay?
          </p>
        )}
        {showEn && (
          <p
            className={
              mode === "bilingual"
                ? "text-[length:var(--text-kid-sm)] text-[#9A3412] italic mb-4 font-[family-name:var(--font-body)]"
                : "font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#7C2D12] mb-4"
            }
          >
            Ready for today&apos;s question?
          </p>
        )}
        <Link
          href="/daily"
          className="inline-flex items-center gap-2 bg-[#F97316] text-white
            font-[family-name:var(--font-display)] font-bold
            px-6 py-3 rounded-[var(--radius-kid)] text-[length:var(--text-kid-base)]
            transition-all duration-200 hover:bg-[#EA580C] hover:shadow-lg
            active:scale-95 motion-reduce:active:scale-100
            focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FDBA74] focus-visible:outline-none
            min-h-[48px] mt-2"
        >
          {label("Bắt đầu câu hỏi hôm nay", "Start today’s question")}
          <span className="text-lg" aria-hidden="true">→</span>
        </Link>
      </section>

      {/* Back to home */}
      <div className="text-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-[#6B7280] hover:text-[#374151] transition-colors font-[family-name:var(--font-display)] font-medium"
        >
          ← {label("Quay về trang chủ", "Back to home")}
        </Link>
      </div>
    </>
  );
}
