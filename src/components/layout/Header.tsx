import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#FFF8F0]/90 border-b border-[#F78C6B]/10">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="text-3xl transition-transform duration-200 group-hover:scale-110">🌟</span>
          <div className="leading-tight">
            <h1 className="font-[family-name:var(--font-display)] font-bold text-[length:var(--text-kid-lg)] text-[#F97316]">
              Vì Sao Nhỉ?
            </h1>
            <p className="text-xs text-[#9CA3AF] font-[family-name:var(--font-body)]">
              Why Why Kids
            </p>
          </div>
        </Link>
        <nav className="flex items-center gap-1">
          <Link
            href="/"
            className="p-2 rounded-[var(--radius-kid)] hover:bg-[#FFF3ED] transition-colors"
            aria-label="Trang chủ / Home"
          >
            <span className="text-xl">🏠</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
