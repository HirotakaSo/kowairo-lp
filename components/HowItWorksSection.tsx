"use client";
import Image from "next/image";
import { useInView } from "@/app/hooks/useInView";

const steps = [
  {
    step: 1,
    tag: "録音前",
    title: "利用者を選んで「開始」",
    description: "看護30分・リハ20分など、自動停止の設定も可能です。",
    image: "/images/app/step1-before.jpg",
  },
  {
    step: 2,
    tag: "録音中",
    title: "いつも通りケアと会話",
    description: "時間が来れば自動で停止。バイタルやメモ、表情など、言葉にならない情報も記録に反映されます。",
    image: "/images/app/step2-recording.jpg",
  },
  {
    step: 3,
    tag: "記録ができる",
    title: "話した内容がSOAP形式に",
    description: "気になる点は「今日のポイント」に整理。コピー＆ペーストで電子カルテに転記できます。",
    image: "/images/app/step3-soap.jpg",
  },
  {
    step: 4,
    tag: "共有文書もできる",
    title: "報告書をワンタップで生成",
    description: "医師用・ケアマネジャー用のレポートを、その場で作成できます。",
    image: "/images/app/step4-report.jpg",
  },
];

export default function HowItWorksSection() {
  const { ref: headRef, inView: headIn } = useInView();
  const { ref: stepsRef, inView: stepsIn } = useInView(0.05);
  const { ref: noteRef, inView: noteIn } = useInView();

  return (
    <section id="how-it-works" className="section-padding bg-white">
      <div className="container-wide">
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`max-w-2xl mb-16 transition-all duration-700 ${headIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="section-label">HOW IT WORKS</span>
          <h2 className="section-title">
            開始を押して、話して、
            <span className="text-teal">止めるだけ</span>
          </h2>
          <p className="section-subtitle">
            画面はすべて実際のアプリです。言葉にならない情報も、その場で書き添えられます。
          </p>
        </div>

        <div
          ref={stepsRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {steps.map((step, i) => (
            <div
              key={step.step}
              className={`transition-all duration-700 ${stepsIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <div className="relative rounded-2xl overflow-hidden border border-gray-200 shadow-md bg-gray-50 aspect-[9/16] mb-5">
                <Image
                  src={step.image}
                  alt={`kowairoアプリ画面：${step.tag}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
                <span className="absolute top-3 left-3 bg-navy text-white text-xs font-bold px-2.5 py-1 rounded-full">
                  {step.step}
                </span>
              </div>
              <p className="text-xs font-bold text-teal tracking-widest mb-1">{step.tag}</p>
              <h3 className="text-lg font-bold text-navy mb-2">{step.title}</h3>
              <p className="text-body text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>

        <div
          ref={noteRef as React.RefObject<HTMLDivElement>}
          className={`mt-16 border-t border-gray-100 pt-10 transition-all duration-700 ${noteIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="font-bold text-navy mb-1">既存システムはそのまま使えます</p>
          <div className="text-body text-sm max-w-2xl space-y-1">
            <p>電子カルテ・レセコンの入れ替えは不要です。</p>
            <p>kowairoが生成した記録・共有文をコピー＆ペーストで転記する運用です。導入のハードルを極限まで下げました。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
