"use client";
import Image from "next/image";
import { useInView } from "@/app/hooks/useInView";

const programs = [
  {
    name: "Incubate Camp",
    status: "2025.10 採択",
    description: "国内有数のVCが集まる合宿型アクセラレーション。エントリーから選抜された16社の起業家として登壇。",
    logo: "/images/recognition/incubate-camp.png",
    width: 800,
    height: 195,
  },
  {
    name: "宇都宮アクセラレーター 2025",
    status: "2026.2 採択",
    description: "宇都宮市によるスタートアップ支援プログラム。同市を第1圏域として展開中。",
    logo: "/images/recognition/utsunomiya-accelerator.png",
    width: 800,
    height: 398,
  },
  {
    name: "Healthcare Venture Knot 2026",
    status: "2026.10 登壇予定",
    description: "医療者とヘルスケアベンチャーを結ぶ国内最大規模のビジネスコンテスト。主催：キャピタルメディカ・ベンチャーズ。",
    logo: "/images/recognition/healthcare-venture-knot.png",
    width: 900,
    height: 300,
  },
];

export default function RecognitionSection() {
  const { ref: headRef, inView: headIn } = useInView();
  const { ref: bodyRef, inView: bodyIn } = useInView();

  return (
    <section id="recognition" className="section-padding bg-cream">
      <div className="container-wide">
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`max-w-2xl mb-16 transition-all duration-700 ${headIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="section-label">RECOGNITION</span>
          <h2 className="section-title">
            外部からの
            <span className="text-teal">評価</span>
          </h2>
          <p className="section-subtitle">
            投資家・自治体・医療ヘルスケア領域の各プログラムで、事業性と現場性の両面を評価いただいています。
          </p>
        </div>

        <div
          ref={bodyRef as React.RefObject<HTMLDivElement>}
          className={`transition-all duration-700 ${bodyIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            {programs.map((p, i) => (
              <div
                key={p.name}
                className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col"
                style={{ transitionDelay: `${i * 120}ms` }}
              >
                <div className="h-36 bg-white flex items-center justify-center px-8 border-b border-gray-100">
                  <Image
                    src={p.logo}
                    alt={p.name}
                    width={p.width}
                    height={p.height}
                    className="max-h-24 w-auto object-contain"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="inline-block w-fit text-xs font-bold text-teal bg-teal/10 px-3 py-1 rounded-full mb-3">
                    {p.status}
                  </span>
                  <h3 className="font-black text-navy mb-2">{p.name}</h3>
                  <p className="text-body text-sm leading-relaxed">{p.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-8 py-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8">
            <div>
              <p className="text-xs text-body mb-1">プレシードラウンド調達（2025年2月）</p>
              <p className="text-4xl font-black text-navy leading-none">
                1,500<span className="text-lg ml-1">万円</span>
              </p>
            </div>
            <p className="text-body text-sm leading-relaxed sm:border-l sm:border-gray-100 sm:pl-8">
              調達資金はプロダクト開発と導入先の拡大に充てています。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
