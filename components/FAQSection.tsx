"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "今の電子カルテと一緒に使えますか？",
    a: "使えます。生成した記録・共有文をコピー＆ペーストで転記する運用です。電子カルテ・レセコンの入れ替えは不要で、カイポケ／iBOW／ワイズマンなど主要な訪問看護向け電子カルテでの利用実績があります。",
  },
  {
    q: "スタッフがITに不慣れでも使えますか？",
    a: "録音・停止のシンプル操作です。導入先では「一番ITツールに疎い職員でも、迷わないインターフェース」が選定理由に挙がっています。\n\n導入時には現地またはオンラインでの操作説明（30分程度）をご提供しており、導入後もチャットでいつでもご質問いただけます。",
  },
  {
    q: "対応端末は？",
    a: "iPhone・iPadに対応しています（iOS）。Android端末は今後対応予定です。Androidでのご利用をご希望の場合は、お気軽にお問い合わせください。",
  },
  {
    q: "訪問時の録音に、ご利用者の同意は必要ですか？",
    a: "当社では、ご利用者・ご家族への説明と同意を前提に運用します。説明の進め方と同意書のテンプレートもご用意しています。\n\n実際の運用としては、新規ご契約時の重要事項説明書に一文加える、既存のご利用者には口頭でお伝えする、といった方法が一般的です。「ケアの質を高めるための記録作成補助として使っています」とお伝えいただくと安心されやすく、先行導入ステーション様では、この説明で録音をお断りされた事例はこれまでありません。",
  },
  {
    q: "録音された会話データはどのように管理されますか？",
    a: "録音データと記録は国内のサーバー上で暗号化して保管され、貴ステーションの登録ユーザー以外はアクセスできません。通信もすべて暗号化されています。\n\n録音データの利用目的は、ご契約ステーション内でのケア記録作成・ケアの質向上に限定しています。第三者への提供や、他の目的での利用は一切ありません。データの保存・削除、AI学習への利用有無などは、貴法人の確認項目に沿ってご説明します。",
  },
  {
    q: "解約したい場合は？",
    a: "月契約のため、いつでも解約できます。年間契約による拘束はありませんので、リスク低く始められます。",
  },
  {
    q: "導入補助金は使えますか？",
    a: "導入補助金の活用実績があります。ご検討中の補助金や自治体の制度に応じて、必要な資料の作成をお手伝いしますので、お問い合わせの際にお知らせください。",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="section-padding bg-cream">
      <div className="container-narrow">
        <div className="text-center mb-16">
          <span className="section-label">FAQ</span>
          <h2 className="section-title">
            ご検討時によくいただく
            <span className="text-teal"> ご質問</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-6 py-5 text-left gap-4"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-bold text-navy text-sm md:text-base leading-snug">
                  <span className="text-teal mr-2">Q.</span>
                  {faq.q}
                </span>
                <ChevronDown
                  size={20}
                  className={`flex-shrink-0 text-teal transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 border-t border-gray-100">
                  <div className="text-body text-sm leading-relaxed pt-4 space-y-3">
                    {faq.a.split("\n\n").map((para, j) => (
                      <p key={j}>{para}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
