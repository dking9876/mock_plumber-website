import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "600", "700"],
  variable: "--font-heebo",
});

export const metadata: Metadata = {
  title: "מים ושירות | אינסטלציה מהירה - שירות אינסטלציה 24/7",
  description: "שירות אינסטלציה מקצועי ומהיר באזור גוש דן. טיפול בנזילות, פתיחת סתימות, התקנות ותיקונים. זמינים 24/7 לשירות חירום.",
  keywords: "אינסטלטור, אינסטלציה, נזילה, סתימה, גוש דן, תל אביב, שירות חירום",
  openGraph: {
    title: "מים ושירות | אינסטלציה מהירה",
    description: "שירות אינסטלציה מקצועי ומהיר באזור גוש דן. מגיעים תוך 60 דקות!",
    locale: "he_IL",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl">
      <body className={`${heebo.variable} font-heebo antialiased bg-white text-slate-dark`}>
        {children}
      </body>
    </html>
  );
}
