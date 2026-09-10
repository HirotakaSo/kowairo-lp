"use client";
import { CalendarCheck, Users, Database, Zap } from "lucide-react";
import { useInView } from "@/app/hooks/useInView";

const conditions = [
  {
    icon: CalendarCheck,
    title: "月契約",
    description: "年間拘束なし。いつでも解約できます。",
  },
  {
    icon: Users,
    title: "少数から開始",
    description: "数名で始めて、あとから追加できます。",
  },
  {
    icon: Database,
    title: "既存システムのまま",
    description: "電子カルテ・レセコンの入替は不要です。",
  },
  {
    icon: Zap,
    title: "即日アカウント発行",
    description: "ユーザー情報の受領後、すぐに発行します。",
  },
];

export default function PricingSection() {
  const { ref: headRef, inView: headIn } = useInView();
  const { ref: bodyRef, inView: bodyIn } = useInView();

  return (
    <section id="pricing" className="section-padding bg-white">
      <div className="container-wide">
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 transition-all duration-700 ${headIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="section-label">PRICE & CONTRACT</span>
          <h2 className="section-title">
            料金と、
            <span className="text-teal">小さく始められる</span>契約条件
          </h2>
          <p className="section-subtitle max-w-xl mx-auto">
            アカウント単位の月額制です。まず数名で試し、合えば広げていただけます。
          </p>
        </div>

        <div
          ref={bodyRef as React.RefObject<HTMLDivElement>}
          className={`grid grid-cols-1 lg:grid-cols-5 gap-6 transition-all duration-700 ${bodyIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Price card */}
          <div className="lg:col-span-2 rounded-2xl overflow-hidden border-2 border-teal shadow-2xl shadow-teal/20 flex flex-col">
            <div className="bg-teal text-white px-8 py-8">
              <p className="text-white/80 text-sm font-medium mb-3">ご利用料金</p>
              <div className="flex items-end gap-2">
                <span className="text-6xl font-black leading-none">4,000</span>
                <span className="text-xl font-bold mb-1">円</span>
              </div>
              <p className="text-white/80 text-sm mt-3">1アカウントあたり／月（税別）</p>
            </div>
            <div className="bg-white px-8 py-6 flex flex-col flex-1">
              <p className="text-navy font-bold mb-1">例：看護師5名なら 月20,000円</p>
              <p className="text-body text-sm mb-6">規模による単価の変動はありません。初期費用もかかりません。</p>
              <a
                href="#contact"
                className="mt-auto block text-center font-bold py-3 px-6 rounded-xl text-sm bg-teal text-white hover:bg-teal-dark transition-colors"
              >
                デモ・導入相談する
              </a>
            </div>
          </div>

          {/* Conditions */}
          <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {conditions.map((c, i) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="bg-cream rounded-2xl border border-gray-100 p-6 flex flex-col"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-full bg-white border border-gray-100 flex items-center justify-center text-teal">
                      <Icon size={20} />
                    </div>
                    <span className="text-3xl font-black text-teal/25 leading-none">{i + 1}</span>
                  </div>
                  <h3 className="text-lg font-black text-navy mb-1">{c.title}</h3>
                  <p className="text-body text-sm leading-relaxed">{c.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-center text-body/60 text-xs mt-8">
          ※料金は2026年9月時点。導入補助金の活用実績もあります。詳細はお問い合わせください。
        </p>
      </div>
    </section>
  );
}
