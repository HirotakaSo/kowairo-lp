const steps = [
  {
    title: "ヒアリング・デモ",
    description: "現在の記録時間と運用を伺い、貴事業所向けの削減効果を試算します。30分のデモで実際の画面と記録生成をご確認いただけます。対面・オンラインどちらでも可。",
    duration: "約30分",
  },
  {
    title: "契約",
    description: "月契約・アカウント単位。まず数名分から始められます。ご納得いただいてからのご契約で、最短1日で完了します。",
    duration: "最短1日",
  },
  {
    title: "アカウント発行",
    description: "ユーザー情報の受領後、即日発行します。電子カルテ・レセコンの入替は不要です。",
    duration: "即日",
  },
  {
    title: "運用開始",
    description: "最短翌日から利用開始。操作説明を支援し、導入後もチャットでいつでもご質問いただけます。",
    duration: "最短翌日〜",
  },
];

export default function FlowSection() {
  return (
    <section id="flow" className="section-padding bg-white">
      <div className="container-narrow">
        <div className="max-w-2xl mb-16">
          <span className="section-label">ONBOARDING</span>
          <h2 className="section-title">
            導入までの
            <span className="text-teal"> 流れ</span>
          </h2>
          <p className="section-subtitle">
            ヒアリング・デモから最短翌日の運用開始まで。担当者が丁寧にサポートします。
          </p>
        </div>

        <div className="divide-y divide-gray-200">
          {steps.map((step, i) => (
            <div key={step.title} className="flex gap-10 py-10 first:pt-0 last:pb-0 items-start">
              <div className="flex-shrink-0 w-28">
                <div className="text-xs font-bold text-teal/60 tracking-widest mb-1">STEP</div>
                <div className="text-4xl font-black text-teal leading-none">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-xs text-body mt-2 bg-cream rounded-full px-2 py-0.5 inline-block border border-gray-200">{step.duration}</p>
              </div>
              <div className="flex-1 pt-1">
                <h3 className="text-2xl font-bold text-navy mb-3">{step.title}</h3>
                <p className="text-body text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
