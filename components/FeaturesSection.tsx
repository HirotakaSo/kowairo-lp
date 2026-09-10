"use client";
import Image from "next/image";
import { Mic, BookOpenCheck, Send, HeartHandshake } from "lucide-react";
import { useInView } from "@/app/hooks/useInView";

const features = [
  {
    num: "1",
    label: "TALK",
    title: "話すだけ",
    description: "訪問中にiPad・iPhoneで録音。特別な操作も、事前の学習も不要です。",
    icon: Mic,
    color: "#4A90D9",
  },
  {
    num: "2",
    label: "CONTEXT",
    title: "背景を読んで、記録ができる",
    description: "フェイスシート・指示書・お薬手帳を取り込み、医療者の思考回路でSOAP化します。",
    icon: BookOpenCheck,
    color: "#E5876B",
  },
  {
    num: "3",
    label: "SHARE",
    title: "連携先に、そのまま届く",
    description: "医師・ケアマネジャーへの報告書を自動生成。受信側は無料・返信不要です。",
    icon: Send,
    color: "#D4A03B",
  },
];

export default function FeaturesSection() {
  const { ref: headRef, inView: headIn } = useInView();
  const { ref: cardsRef, inView: cardsIn } = useInView();
  const { ref: acpRef, inView: acpIn } = useInView();

  const fade = (inView: boolean) =>
    `transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`;

  return (
    <section id="features" className="section-padding bg-cream">
      <div className="container-wide">
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`text-center mb-16 ${fade(headIn)}`}
        >
          <span className="section-label">SERVICE</span>
          <h2 className="section-title">
            話すだけで、
            <span className="text-teal">記録から共有まで</span>終わる
          </h2>
          <p className="section-subtitle max-w-2xl mx-auto">
            音声入力ツールではありません。記録から、文書、連携先への共有までを担います。
          </p>
        </div>

        {/* Feature 1-3 */}
        <div
          ref={cardsRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6"
        >
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={f.title}
                className={`bg-white rounded-2xl p-8 border border-gray-100 shadow-sm ${fade(cardsIn)}`}
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="flex items-center justify-between mb-6">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: `${f.color}1A`, color: f.color }}
                  >
                    <Icon size={22} />
                  </div>
                  <span className="text-4xl font-black leading-none" style={{ color: f.color, opacity: 0.25 }}>
                    {f.num}
                  </span>
                </div>
                <p className="text-xs font-bold tracking-widest mb-1" style={{ color: f.color }}>{f.label}</p>
                <h3 className="text-xl font-black text-navy mb-3">{f.title}</h3>
                <p className="text-body leading-relaxed text-sm">{f.description}</p>
              </div>
            );
          })}
        </div>

        {/* Feature 4: ACP */}
        <div
          ref={acpRef as React.RefObject<HTMLDivElement>}
          className={`bg-navy rounded-2xl text-white overflow-hidden grid grid-cols-1 md:grid-cols-5 ${fade(acpIn)}`}
        >
          <div className="md:col-span-3 p-8 md:p-12 flex flex-col justify-center">
            <div className="flex items-center justify-between mb-6">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-mustard">
                <HeartHandshake size={22} />
              </div>
              <span className="text-4xl font-black leading-none text-mustard opacity-40">4</span>
            </div>
            <p className="text-xs font-bold text-mustard tracking-widest mb-1">ACP</p>
            <h3 className="text-xl md:text-2xl font-black mb-3">ACPが、会話から溜まる</h3>
            <p className="text-white/70 leading-relaxed text-sm mb-6">
              本人の価値観や希望を会話から検出し、多職種で共有できます。
              「どこで、誰と、どう過ごしたいか」が、日々の訪問の中から自然に積み上がります。
            </p>
            <div className="flex flex-wrap gap-2">
              {["ケアのゴールを自動抽出", "療養・看取りの場所の希望", "多職種でそのまま共有"].map((t) => (
                <span key={t} className="text-xs bg-white/10 text-white/80 px-3 py-1.5 rounded-full">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div className="md:col-span-2 relative bg-white/5 flex items-end justify-center px-8 pt-8 md:pt-10">
            <div className="w-full max-w-[260px] rounded-t-2xl overflow-hidden border-4 border-b-0 border-white/20 shadow-2xl">
              <Image
                src="/images/app/acp-summary.jpg"
                alt="kowairoのACPサマリー画面"
                width={720}
                height={1563}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>

        <p className="text-center text-navy font-bold mt-12">
          記録の本質は「申し送り」。書くところから、届けるところまでを一気通貫で担います。
        </p>
      </div>
    </section>
  );
}
