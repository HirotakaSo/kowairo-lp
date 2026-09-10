import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-noto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "kowairo（コワイロ）| 話すだけで、記録から共有まで終わる 在宅医療のAIインフラ",
  description:
    "訪問中に録音するだけ。指示書・フェイスシートを読み込んだAIが、医療者の思考回路でSOAP記録と医師・ケアマネ向け報告書を生成。記録時間80%削減（1件15分→3分）。月契約・1アカウント4,000円から、既存の電子カルテはそのままで使えます。",
  openGraph: {
    title: "kowairo（コワイロ）| 話すだけで、記録から共有まで終わる",
    description:
      "現役医師が開発する在宅医療のAIインフラ。訪問中に録音するだけで、SOAP記録から医師・ケアマネへの報告書まで自動生成。記録時間80%削減。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} font-sans antialiased bg-cream`}>
        {children}
      </body>
    </html>
  );
}
