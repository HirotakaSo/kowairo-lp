"use client";
import Image from "next/image";
import { useInView } from "@/app/hooks/useInView";

export default function FounderSection() {
  const { ref: photoRef, inView: photoIn } = useInView();
  const { ref: textRef, inView: textIn } = useInView();
  const { ref: missionRef, inView: missionIn } = useInView();

  return (
    <section id="team" className="section-padding bg-white">
      <div className="container-wide">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Photo */}
          <div
            ref={photoRef as React.RefObject<HTMLDivElement>}
            className={`relative transition-all duration-700 ${photoIn ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
          >
            <Image
              src="/images/ceo.jpg"
              alt="代表取締役・医師 宗 大貴"
              width={560}
              height={640}
              className="w-full max-w-md mx-auto lg:mx-0 object-cover rounded-2xl"
            />
            <div className="max-w-md mx-auto lg:mx-0 mt-6 bg-cream rounded-2xl px-6 py-5 border border-gray-100">
              <p className="text-navy text-sm font-bold leading-relaxed">
                「機能の説明」ではなく「使っている人の説明」ができる。
              </p>
              <p className="text-body text-xs mt-1">導入先が決め手に挙げた理由のひとつです。</p>
            </div>
          </div>

          {/* Message */}
          <div
            ref={textRef as React.RefObject<HTMLDivElement>}
            className={`transition-all duration-700 delay-150 ${textIn ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}
          >
            <span className="section-label">TEAM</span>
            <h2 className="section-title mb-4">
              つくっているのは、<br />
              <span className="text-teal">現場に立つ現役の医師です。</span>
            </h2>
            <p className="text-body leading-relaxed mb-8">
              代表は今も週に一度、訪問診療の現場に立っています。顧客と同じ解像度で課題を捉えたプロダクトです。
            </p>

            <div className="space-y-5 text-body leading-relaxed">
              <p className="font-bold text-navy">看護師が見ている景色と、医師が見ている景色は違う。訪問診療の現場で、何度もそう感じてきました。</p>
              <p>
                患者さんが今後どうしていきたいのか。どこで、誰と過ごしたいのか。どんな最期を望んでいるのか。より多くの時間を共にする看護師は、生活の中でその本音に触れています。ただ、看護師が「当たり前」と思っている情報は、患者さんが医師に直接話さない限り、私たちには届かないことが多い。
              </p>
              <p>
                kowairoは、看護師が見ている景色を、医師やケアマネ、ご家族が自然に共有できる仕組みをつくるために生まれました。記録の負担をゼロに近づけ、本当に大切な気づきがチーム全員の財産になる。それが、私が現役の医師として、最も力を注ぎたいことです。
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-100">
              <p className="font-black text-navy text-lg">宗 大貴 / Hirotaka So</p>
              <p className="text-body text-sm mt-1">株式会社医伝士 代表取締役・医師</p>
              <p className="text-body text-sm mt-3 leading-relaxed">
                慶應義塾大学医学部卒業。大学病院・市中病院で6年の臨床を経て、2024年に株式会社医伝士を創業。現在も都内の訪問診療クリニック・耳鼻咽喉科クリニックで医師として診療を続けている。
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {["耳鼻咽喉科専門医", "訪問診療医（現役）", "AI開発の資格を保有", "緩和ケア研修会修了"].map((t) => (
                  <span key={t} className="text-xs bg-cream text-navy border border-gray-100 px-3 py-1.5 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mission */}
        <div
          ref={missionRef as React.RefObject<HTMLDivElement>}
          className={`mt-20 bg-navy rounded-2xl p-8 md:p-12 text-white grid grid-cols-1 lg:grid-cols-5 gap-8 transition-all duration-700 ${missionIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <div className="lg:col-span-2">
            <p className="text-xs font-bold text-mustard tracking-widest mb-3">MISSION</p>
            <h3 className="text-2xl md:text-3xl font-black leading-snug">
              医療従事者の幸福と、<br />患者の幸福を両立する。
            </h3>
          </div>
          <div className="lg:col-span-3 text-white/70 text-sm leading-relaxed space-y-3">
            <p>いまの医療は、現場の使命感と自己犠牲の上に成り立っています。医療者が犠牲にならなくても、良い医療が成り立つ状態をつくる。記録と申し送りの効率化は、その入口にすぎません。</p>
            <p>目指すのは、患者さんの人生を起点にした多職種連携（ACP）です。患者さんと最も長い時間を過ごし、一番情報を持っているのは、訪問看護師とセラピストです。その貴重な情報が医師やケアマネジャーに活かされていない現状を、同じ記録を共有する仕組みで変えていきます。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
