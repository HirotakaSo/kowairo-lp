"use client";
import { useState } from "react";
import { useInView } from "@/app/hooks/useInView";
import { useCountUp } from "@/app/hooks/useCountUp";

const benefits = [
  {
    title: "現場の負担が減る",
    items: ["訪問の合間に記録が終わる", "持ち帰り仕事・残業がなくなる", "昼休憩が取れるようになる"],
    color: "#4A90D9",
  },
  {
    title: "記録とケアの質が上がる",
    items: ["新人もベテランも読める記録に", "本人の希望や迷いを取りこぼさない", "利用者にとって最善のケアに集中できる"],
    color: "#E5876B",
  },
  {
    title: "浮いた時間をチームに",
    items: ["採用・教育・連携に時間を使える", "医師・ケアマネへの報告が早く、丁寧に", "人が増えてもケアの質が落ちない"],
    color: "#D4A03B",
  },
];

export default function ROISection() {
  const { ref: headRef, inView: headIn } = useInView();
  const { ref: statsRef, inView: statsIn } = useInView();
  const { ref: calcRef, inView: calcIn } = useInView();
  const { ref: benefitsRef, inView: benefitsIn } = useInView();

  const [hoveredBenefit, setHoveredBenefit] = useState<number | null>(null);

  const count80 = useCountUp(80, 1600, statsIn);
  const countHours = useCountUp(1004, 1800, statsIn);
  const countRecords = useCountUp(5020, 1800, statsIn);

  return (
    <section id="roi" className="section-padding bg-white">
      <div className="container-wide">
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`max-w-2xl mb-16 transition-all duration-700 ${headIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="section-label">EFFECT</span>
          <h2 className="section-title">
            費用対効果の
            <span className="text-teal">根拠</span>
          </h2>
          <p className="section-subtitle">
            稟議での試算にお使いいただけるよう、実測値と算出の前提をまとめています。
          </p>
        </div>

        {/* Main stats */}
        <div
          ref={statsRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6"
        >
          {/* Left: Primary stat */}
          <div className={`bg-navy rounded-2xl p-10 flex flex-col justify-between min-h-[280px] transition-all duration-700 ${statsIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <p className="text-white/50 text-sm font-medium">記録にかかる時間（1件あたり）の削減率</p>
            <div>
              <div className="flex items-end gap-3 mb-4">
                <span className="text-8xl font-black text-teal leading-none">{count80}</span>
                <span className="text-4xl font-black text-white/60 mb-3">%</span>
              </div>
              <div className="flex items-center gap-5 mb-3">
                <div className="whitespace-nowrap">
                  <p className="text-xs text-white/50 mb-1">導入前</p>
                  <p className="text-3xl font-black text-white/70">15<span className="text-base">分</span></p>
                </div>
                <span className="text-2xl text-white/30 font-light">→</span>
                <div className="whitespace-nowrap">
                  <p className="text-xs text-white/50 mb-1">導入後</p>
                  <p className="text-3xl font-black text-teal">3<span className="text-base">分</span></p>
                </div>
              </div>
              <p className="text-white/70 text-sm mb-3">1件あたり12分短縮。訪問直後に記録が終わります。</p>
              <p className="text-white/40 text-xs">
                ※2026年1月以降（PoC期間を含む）の導入先平均。導入前15分→導入後3分、1件12分短縮として換算。
              </p>
            </div>
          </div>

          {/* Right: Two smaller stats */}
          <div className="grid grid-rows-2 gap-6">
            <div className={`bg-cream rounded-2xl border border-gray-100 px-8 py-6 flex items-center gap-6 transition-all duration-700 delay-150 ${statsIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="flex-1">
                <p className="text-body text-xs mb-1">導入先全体で削減した記録時間（累計）</p>
                <p className="text-5xl font-black text-coral leading-none">
                  {countHours.toLocaleString()}<span className="text-xl ml-1">時間</span>
                </p>
              </div>
            </div>

            <div className={`bg-cream rounded-2xl border border-gray-100 px-8 py-6 flex items-center gap-6 transition-all duration-700 delay-300 ${statsIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
              <div className="flex-1">
                <p className="text-body text-xs mb-1">kowairoで処理した記録の件数</p>
                <p className="text-5xl font-black text-mustard leading-none">
                  {countRecords.toLocaleString()}<span className="text-xl ml-1">件</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Calculation example */}
        <div
          ref={calcRef as React.RefObject<HTMLDivElement>}
          className={`bg-cream rounded-2xl border border-gray-100 p-8 md:p-10 mb-12 transition-all duration-700 ${calcIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="text-xs font-bold text-teal tracking-widest mb-2">試算例</p>
          <h3 className="text-navy font-black text-xl mb-6">
            看護師5名・1人1日4件・月20日稼働 ＝ 月400件の場合
          </h3>
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6 mb-6">
            <div className="bg-white rounded-xl px-6 py-4 border border-gray-100 text-center">
              <p className="text-xs text-body mb-1">1件あたり短縮</p>
              <p className="text-2xl font-black text-navy">12<span className="text-sm">分</span></p>
            </div>
            <span className="text-xl text-gray-300 font-light text-center">×</span>
            <div className="bg-white rounded-xl px-6 py-4 border border-gray-100 text-center">
              <p className="text-xs text-body mb-1">月間件数</p>
              <p className="text-2xl font-black text-navy">400<span className="text-sm">件</span></p>
            </div>
            <span className="text-xl text-gray-300 font-light text-center">＝</span>
            <div className="bg-white rounded-xl px-6 py-4 border border-teal/40 text-center">
              <p className="text-xs text-body mb-1">月間削減時間</p>
              <p className="text-2xl font-black text-teal">約80<span className="text-sm">時間</span></p>
            </div>
            <span className="text-xl text-gray-300 font-light text-center">≒</span>
            <div className="bg-teal rounded-xl px-6 py-4 text-center text-white">
              <p className="text-xs text-white/80 mb-1">人件費換算（時給2,000円）</p>
              <p className="text-2xl font-black">月 約16<span className="text-sm">万円</span></p>
            </div>
          </div>
          <p className="text-body text-sm">
            同じ体制でのご利用料金は<strong className="text-navy">月20,000円（4,000円 × 5アカウント、税別）</strong>です。
          </p>
          <p className="text-body/50 text-xs mt-3">
            ※試算例は前提を置いた計算です。件数・人件費単価・体制により変動するため、貴事業所の数値に置き換えてご確認ください。
          </p>
        </div>

        {/* Benefits */}
        <div
          ref={benefitsRef as React.RefObject<HTMLDivElement>}
          className={`grid grid-cols-1 md:grid-cols-3 gap-4 transition-all duration-700 ${benefitsIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {benefits.map((b, i) => {
            const isHovered = hoveredBenefit === i;
            return (
              <div
                key={b.title}
                className="rounded-2xl p-7 border transition-all duration-300 cursor-default"
                style={{
                  backgroundColor: isHovered ? b.color : "#ffffff",
                  borderColor: isHovered ? b.color : "#e5e7eb",
                  boxShadow: isHovered ? `0 8px 24px ${b.color}40` : "0 1px 4px rgba(0,0,0,0.06)",
                }}
                onMouseEnter={() => setHoveredBenefit(i)}
                onMouseLeave={() => setHoveredBenefit(null)}
              >
                <div className="flex items-center gap-3 mb-5">
                  <span
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0 transition-all duration-300"
                    style={{
                      backgroundColor: isHovered ? "rgba(255,255,255,0.25)" : b.color,
                      color: "#ffffff",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3
                    className="font-bold text-sm transition-colors duration-300"
                    style={{ color: isHovered ? "#ffffff" : "#1a2b4a" }}
                  >
                    {b.title}
                  </h3>
                </div>
                <ul className="space-y-2.5">
                  {b.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs leading-relaxed transition-colors duration-300"
                      style={{ color: isHovered ? "rgba(255,255,255,0.9)" : "#6b7280" }}
                    >
                      <span
                        className="mt-0.5 shrink-0 font-bold transition-colors duration-300"
                        style={{ color: isHovered ? "rgba(255,255,255,0.9)" : b.color }}
                      >✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
