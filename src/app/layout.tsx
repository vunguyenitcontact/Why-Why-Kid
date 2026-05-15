import type { Metadata, Viewport } from "next";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Vì Sao Nhỉ? | Why Why Kids",
    template: "%s | Vì Sao Nhỉ?",
  },
  description:
    "Ứng dụng giáo dục song ngữ Việt-Anh cho trẻ 4-10 tuổi. Khám phá khoa học, thiên nhiên qua câu hỏi, câu chuyện, và thí nghiệm vui. Bilingual Vietnamese-English educational app for curious kids aged 4-10.",
  keywords: [
    "education",
    "giáo dục",
    "bilingual",
    "song ngữ",
    "children",
    "trẻ em",
    "science",
    "khoa học",
    "Vietnamese",
    "tiếng Việt",
    "kids learning",
    "học tập",
  ],
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Vì Sao Nhỉ?",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: "en_US",
    siteName: "Vì Sao Nhỉ? / Why Why Kids",
    title: "Vì Sao Nhỉ? — Ứng dụng giáo dục song ngữ cho trẻ em",
    description:
      "Khám phá khoa học và thiên nhiên qua câu hỏi, câu chuyện, và thí nghiệm vui cho bé 4-10 tuổi. Explore science and nature through bilingual questions, stories, and fun experiments.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/images/ui/icon-192.svg",
    apple: "/images/ui/icon-192.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#F97316",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen antialiased">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
