"use client";
import { useInView } from "@/app/hooks/useInView";

const cases = [
  {
    station: "まいど訪問看護ステーション",
    profile: "品川区・看護師3名・リハ2名・開設3か月目",
    before: "1件20分以上",
    after: "約5分",
    headline: "新人もベテランも読める記録に",
    quote:
      "『ここまで書くのは無理』と諦めていた記録が残せるようになりました。新人でもベテランでも読みやすく、人が増えてもケアの質が落ちていません。",
    color: "#4A90D9",
  },
  {
    station: "ファミリーナース西落合",
    profile: "新宿区・看護師6名・精神科特化",
    before: "6〜7件をまとめて2〜3時間",
    after: "1件3〜4分",
    headline: "利用者にとって最善のケアに集中",
    quote:
      "『あれ書かないと』と頭の片隅に置き続ける負担がなくなり、昼休憩が取れるようになりました。利用者さんにとって一番いいケアに集中できています。",
    color: "#E5876B",
  },
  {
    station: "すえひろ訪問看護ステーション",
    profile: "足立区・看護師約12名・リハ8名",
    before: "事業所に戻ってから記録",
    after: "訪問の合間に完了",
    headline: "浮いた時間を採用・教育・連携に",
    quote:
      "事業所に戻るまでに記録が終わります。空いた時間で採用や勉強、外部とのやり取りなど、重要だけれど後回しになっていたことに時間を使えています。",
    color: "#D4A03B",
  },
];

const clients = [
  "まいど訪問看護ステーション",
  "ファミリーナース西落合",
  "すえひろ訪問看護ステーション",
  "のぞみ医療株式会社",
  "株式会社エンスリー",
  "株式会社TBEC-SS",
  "株式会社ウェチャーアス",
  "株式会社コアエイド",
];

export default function TestimonialsSection() {
  const { ref: voiceRef, inView: voiceIn } = useInView(0.1);
  const { ref: marqueeRef, inView: marqueeIn } = useInView(0.1);

  return (
    <section id="testimonials" className="section-padding bg-cream">
      <div className="container-wide">

        {/* Case studies */}
        <div
          ref={voiceRef as React.RefObject<HTMLDivElement>}
          className={`transition-all duration-700 ${voiceIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="section-label">VOICE</span>
          <h2 className="section-title">
            時短の先で、
            <span className="text-coral">記録とケアの質</span>が上がっています
          </h2>
          <p className="section-subtitle max-w-2xl mb-12">
            導入先へのヒアリングと利用データ（2026年）より。規模が違っても定着し、浮いた時間は記録の質・利用者へのケア・チームづくりに向いています。
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {cases.map((c, i) => (
              <div
                key={c.station}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 flex flex-col transition-all duration-700"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <p className="font-black text-navy text-lg leading-snug">{c.station}</p>
                <p className="text-body/60 text-xs mt-1 mb-6">{c.profile}</p>

                <div className="bg-cream rounded-xl px-5 py-4 mb-6">
                  <p className="text-xs text-body mb-1">記録時間</p>
                  <p className="text-sm text-body/70 line-through decoration-body/40">{c.before}</p>
                  <p className="text-2xl font-black leading-tight mt-1" style={{ color: c.color }}>
                    → {c.after}
                  </p>
                </div>

                <p className="font-bold text-navy mb-3">{c.headline}</p>
                <p className="text-body text-sm leading-relaxed flex-1">
                  「{c.quote}」
                </p>
              </div>
            ))}
          </div>

          <p className="text-body/50 text-xs mt-6">
            ※引用はヒアリングの発言から要旨を抜粋。時間は各事業所の管理者の実感値で、記録の詳しさや体制により変動します。
          </p>
        </div>

        {/* Marquee client strip */}
        <div
          ref={marqueeRef as React.RefObject<HTMLDivElement>}
          className={`mt-20 transition-all duration-700 ${marqueeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="section-label">CLIENTS</span>
          <h2 className="section-title mb-8">
            導入いただいている
            <span className="text-teal"> 訪問看護ステーション</span>
          </h2>

          <div className="relative overflow-hidden border-t border-b border-gray-200 py-5">
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />
            <div className="flex animate-marquee whitespace-nowrap">
              {[...clients, ...clients].map((name, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-3 mx-8 text-navy font-bold text-sm"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0" />
                  {name}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
