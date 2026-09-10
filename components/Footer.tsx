import Image from "next/image";

const footerLinks = [
  { label: "サービス", href: "#features" },
  { label: "使い方", href: "#how-it-works" },
  { label: "導入効果", href: "#roi" },
  { label: "導入事例", href: "#testimonials" },
  { label: "料金", href: "#pricing" },
  { label: "セキュリティ", href: "#security" },
  { label: "よくある質問", href: "#faq" },
  { label: "お問い合わせ", href: "#contact" },
];

const company = [
  { label: "会社名", value: "株式会社医伝士（IDENSHI Inc.）" },
  { label: "設立", value: "2024年4月16日" },
  { label: "代表者", value: "代表取締役　宗 大貴（医師）" },
  { label: "所在地", value: "〒104-0033　東京都中央区新川2-10-1-1315" },
  { label: "事業内容", value: "在宅医療向けAIサービス「kowairo」の開発・提供／看護師の人材紹介・キャリア支援" },
  { label: "お問い合わせ", value: "info@idenshi.net" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 text-body py-12">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 mb-10">
          <div className="lg:col-span-2">
            <div className="mb-3">
              <Image
                src="/images/kowairo-logo.png"
                alt="kowairo"
                width={120}
                height={36}
                className="object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed max-w-xs text-body">
              在宅医療のAIインフラ。<br />
              話すだけで、記録から共有まで終わる。
            </p>
            <div className="mt-6">
              <Image
                src="/images/idenshi-logo.png"
                alt="株式会社医伝士"
                width={100}
                height={32}
                className="object-contain"
              />
            </div>
            <p className="text-xs mt-2 text-body/60">医療従事者の幸福と、患者の幸福を両立する。</p>
            <nav className="flex flex-wrap gap-x-6 gap-y-2 mt-6">
              {footerLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-xs hover:text-teal transition-colors"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="lg:col-span-3">
            <p className="text-xs font-bold text-navy tracking-widest mb-4">COMPANY</p>
            <dl className="divide-y divide-gray-200 border-t border-b border-gray-200">
              {company.map((row) => (
                <div key={row.label} className="flex flex-col sm:flex-row gap-1 sm:gap-6 py-3 text-sm">
                  <dt className="sm:w-28 flex-shrink-0 text-body/60">{row.label}</dt>
                  <dd className="text-navy">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="border-t border-gray-200 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-body/60">
          <p>&copy; 2026 株式会社医伝士 All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-teal transition-colors">プライバシーポリシー</a>
            <a href="#" className="hover:text-teal transition-colors">利用規約</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
