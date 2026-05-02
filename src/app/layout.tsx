import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vì Sao Nhỉ? | Why Why Kids",
  description: "Ứng dụng giáo dục song ngữ Việt-Anh cho trẻ 4-10 tuổi. Bilingual Vietnamese-English educational app for children aged 4-10.",
  keywords: ["education", "giáo dục", "bilingual", "song ngữ", "children", "trẻ em", "science", "khoa học"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
