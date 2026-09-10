"use client";
import { useInView } from "@/app/hooks/useInView";

const challenges = [
  {
    num: "01",
    tag: "時間圧迫",
    title: "記録のための時間",
    description:
      "訪問後にまとめて記録。2〜3時間かかり、昼休憩も取れない。",
    accentColor: "#E5876B",
  },
  {
    num: "02",
    tag: "記憶頼り",
    title: "情報の抜け漏れ",
    description:
      "数件前の訪問は記憶が曖昧。本人の希望や迷いを取りこぼす。",
    accentColor: "#D4A03B",
  },
  {
    num: "03",
    tag: "質の属人化",
    title: "記録のばらつき",
    description:
      "コピペで簡素化。書き方も量も、人ごとに違う。",
    accentColor: "#4A90D9",
  },
  {
    num: "04",
    tag: "連携の負荷",
    title: "二重・三重入力",
    description:
      "カルテに加えて、連携ツールにも同じ内容を転記する。",
    accentColor: "#1F2A44",
  },
];

export default function ChallengeSection() {
  const { ref: headRef, inView: headIn } = useInView();
  const { ref: listRef, inView: listIn } = useInView();
  const { ref: bridgeRef, inView: bridgeIn } = useInView();

  return (
    <section id="challenge" className="section-padding bg-white">
      <div className="container-wide">
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`mb-16 transition-all duration-700 ${headIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="section-label">ISSUE</span>
          <h2 className="section-title">
            記録の負担が、<br className="md:hidden" />
            <span className="text-coral">訪問看護の現場を圧迫</span>している
          </h2>
          <p className="section-subtitle max-w-2xl">
            診療報酬は時間単位。記録は訪問時間の外に押し出され、残業になります。
          </p>
        </div>

        <div
          ref={listRef as React.RefObject<HTMLDivElement>}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2"
        >
          {challenges.map((item, i) => (
            <div
              key={item.title}
              className={`flex items-start gap-6 py-8 border-t border-gray-100 transition-all duration-700 ${listIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              {/* Large number */}
              <div className="flex-shrink-0 w-16">
                <span
                  className="text-6xl font-black leading-none"
                  style={{ color: item.accentColor, opacity: 0.25 }}
                >
                  {item.num}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 pt-1">
                <span
                  className="inline-block text-xs font-bold text-white px-2.5 py-1 rounded-full mb-3"
                  style={{ backgroundColor: item.accentColor }}
                >
                  {item.tag}
                </span>
                <h3 className="text-2xl font-black text-navy mb-2">{item.title}</h3>
                <p className="text-body leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Bridge */}
        <div
          ref={bridgeRef as React.RefObject<HTMLDivElement>}
          className={`mt-12 bg-cream rounded-2xl px-8 py-8 md:px-12 flex flex-col md:flex-row md:items-center gap-6 transition-all duration-700 ${bridgeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <p className="flex-1 text-navy font-bold text-lg leading-relaxed">
            時間がないから記録を後回しにし、質が落ちてまた時間を奪われる。
            <br className="hidden md:block" />
            この悪循環が、構造的に回っています。
          </p>
          <div className="flex-shrink-0 text-teal font-black text-2xl whitespace-nowrap">
            kowairoが断ち切ります
          </div>
        </div>
      </div>
    </section>
  );
}
