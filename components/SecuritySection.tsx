"use client";
import { ShieldCheck, Server, FileCheck } from "lucide-react";
import { useInView } from "@/app/hooks/useInView";

const pillars = [
  {
    icon: ShieldCheck,
    title: "録音は同意のうえで",
    description: "ご利用者・ご家族への説明と同意を前提に運用。説明の進め方と同意書のテンプレートもご案内します。",
  },
  {
    icon: Server,
    title: "国内サーバーで暗号化保管",
    description: "録音データと記録は国内のサーバーに暗号化して保管します。",
  },
  {
    icon: FileCheck,
    title: "医療情報ガイドラインを踏まえた設計",
    description: "個人情報保護法および厚労省・経産省の関連ガイドラインを踏まえて設計しています。",
  },
];

export default function SecuritySection() {
  const { ref: headRef, inView: headIn } = useInView();
  const { ref: bodyRef, inView: bodyIn } = useInView();

  return (
    <section id="security" className="section-padding bg-cream">
      <div className="container-wide">
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`max-w-2xl mb-16 transition-all duration-700 ${headIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="section-label">SECURITY</span>
          <h2 className="section-title">
            患者情報を扱う前提で、
            <span className="text-teal">設計しています</span>
          </h2>
          <p className="section-subtitle">
            医療情報を取り扱うサービスとして、安全性と運用の透明性を重視しています。
          </p>
        </div>

        <div
          ref={bodyRef as React.RefObject<HTMLDivElement>}
          className={`transition-all duration-700 ${bodyIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
                  <div className="w-12 h-12 rounded-full bg-teal/10 text-teal flex items-center justify-center mb-5">
                    <Icon size={22} />
                  </div>
                  <h3 className="text-lg font-black text-navy mb-3 leading-snug">{p.title}</h3>
                  <p className="text-body text-sm leading-relaxed">{p.description}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-navy rounded-2xl p-8 md:p-10 text-white">
            <p className="text-xs font-bold text-mustard tracking-widest mb-2">FOR YOUR REVIEW PROCESS</p>
            <h3 className="text-xl font-black mb-4">貴法人の確認プロセスへの対応</h3>
            <div className="text-white/70 text-sm leading-relaxed space-y-2 max-w-3xl">
              <p>セキュリティチェックシートへのご記入、情報システム部門・顧問先へのご説明、利用規約・技術仕様の個別提供に対応します。</p>
              <p>データの保存・削除、AI学習への利用有無なども、確認項目に沿ってご説明します。</p>
            </div>
            <p className="text-white/40 text-xs mt-5">※技術仕様の詳細・サービス利用規約は、ご要望に応じて個別にご提供します。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
