"use client";
import { X, Check } from "lucide-react";
import { useInView } from "@/app/hooks/useInView";

const generic = {
  name: "一般的な音声記録AI",
  input: "入力は、その場の会話だけ",
  output: "便秘が続いている。排便コントロールが主題。",
  points: [
    "「脳梗塞」のような病名は、日々の会話には出てこない",
    "便秘などの些細な変化が主病名に置かれてしまう",
    "修正が多く、ゼロから書くほうが楽になる",
  ],
};

const kowairo = {
  name: "kowairo",
  input: "訪問前に指示書・フェイスシートを読み、背景を知ったうえで聞く",
  output: "脳梗塞後のリハビリを継続、歩行訓練は順調。便秘の訴えあり、水分摂取を促した。",
  points: [
    "指示書・フェイスシートで病歴と背景を先に把握",
    "会話に出ない主病名も、正しい位置に置かれる",
    "その日の訴えは付随症状として、正しい重みで並ぶ",
  ],
};

export default function DifferenceSection() {
  const { ref: headRef, inView: headIn } = useInView();
  const { ref: bodyRef, inView: bodyIn } = useInView(0.1);

  return (
    <section id="difference" className="section-padding bg-cream">
      <div className="container-wide">
        <div
          ref={headRef as React.RefObject<HTMLDivElement>}
          className={`max-w-3xl mb-12 transition-all duration-700 ${headIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <span className="section-label">DIFFERENCE</span>
          <h2 className="section-title">
            医療従事者の頭脳を、
            <span className="text-teal">AIで再現</span>
          </h2>
          <p className="section-subtitle">
            その場の会話だけから記録をつくるAIは、病歴や背景を知らないまま、その日の訴えを主病名に置いてしまいます。
          </p>
        </div>

        <div
          ref={bodyRef as React.RefObject<HTMLDivElement>}
          className={`transition-all duration-700 ${bodyIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          {/* Same premise */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-6 py-5 md:px-8 md:py-6 mb-6 flex flex-col md:flex-row md:items-center gap-4">
            <span className="flex-shrink-0 inline-block text-xs font-bold text-navy bg-gray-100 px-3 py-1.5 rounded-full w-fit">
              同じ前提
            </span>
            <p className="text-navy font-medium leading-relaxed">
              脳梗塞後、リハビリ中の利用者さん。経過は安定。今日の訪問では「便秘が続いている」という訴えがあった。
            </p>
          </div>

          {/* Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Generic */}
            <div className="bg-white rounded-2xl border border-gray-200 p-8 flex flex-col">
              <p className="text-xs font-bold text-body/60 tracking-widest mb-1">GENERAL</p>
              <h3 className="text-xl font-black text-body mb-2">{generic.name}</h3>
              <p className="text-sm text-body/70 mb-6">{generic.input}</p>
              <div className="bg-gray-50 rounded-xl p-5 mb-6 border border-gray-100">
                <p className="text-xs text-body/50 mb-2">生成される記録</p>
                <p className="text-navy font-medium leading-relaxed">「{generic.output}」</p>
              </div>
              <ul className="space-y-3 mt-auto">
                {generic.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-body leading-relaxed">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-coral/15 text-coral flex items-center justify-center">
                      <X size={12} strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>

            {/* kowairo */}
            <div className="bg-white rounded-2xl border-2 border-teal shadow-xl shadow-teal/10 p-8 flex flex-col relative">
              <p className="text-xs font-bold text-teal tracking-widest mb-1">KOWAIRO</p>
              <h3 className="text-xl font-black text-navy mb-2">{kowairo.name}</h3>
              <p className="text-sm text-body mb-6">{kowairo.input}</p>
              <div className="bg-teal/5 rounded-xl p-5 mb-6 border border-teal/20">
                <p className="text-xs text-teal mb-2">生成される記録</p>
                <p className="text-navy font-medium leading-relaxed">「{kowairo.output}」</p>
              </div>
              <ul className="space-y-3 mt-auto">
                {kowairo.points.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-navy leading-relaxed">
                    <span className="mt-0.5 flex-shrink-0 w-5 h-5 rounded-full bg-teal/15 text-teal flex items-center justify-center">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="text-center text-navy font-bold mt-10">
            直す量が少ない。これが継続率につながっています。
          </p>
        </div>
      </div>
    </section>
  );
}
