export const metadata = {
  title: "代表メッセージ | 株式会社W.O.JP",
};

const FULL_MESSAGE =
  "夢を持てと言われても自信ない…私は大学中退職人営業から起業。結果でひっくり返せ。ここで自信を手に入れよう。";

export default function MessagePage() {
  return (
    <div className="wojp-page-shell">
      <div className="wojp-section-layout">
        <header className="wojp-section-header-main">
          <p className="wojp-section-eyebrow">Message</p>
          <h1 className="wojp-section-heading">代表メッセージ</h1>
          <p className="wojp-section-lead">
            同じ20代として。大学中退からスタートした一人の若者として。
            「自信がない」と感じているあなたに伝えたいことがあります。
          </p>
        </header>

        <section className="wojp-main-section">
          <article className="wojp-message-blockquote">
            <p>{FULL_MESSAGE}</p>
          </article>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Why MVV?</p>
              <h2 className="wojp-section-title">MVVに込めた想い</h2>
            </div>
          </div>
          <article className="wojp-section-block">
            <h3 className="wojp-section-block-title">Mission「未経験を最強の武器へ」</h3>
            <p className="wojp-section-block-body">
              自分自身がそうだったように、「何者でもない自分」に焦る気持ちは痛いほど分かります。
              だからこそ、未経験だからこそ持てる素直さ・吸収力・フラットな視点に投資したい。
            </p>
          </article>
          <article className="wojp-section-block" style={{ marginTop: 12 }}>
            <h3 className="wojp-section-block-title">Vision「挑戦者の投資家」</h3>
            <p className="wojp-section-block-body">
              「挑戦したい」と口に出した人に、本気で賭ける会社でありたい。
              その想いから、事業ではなく「人」に投資するというビジョンを掲げました。
            </p>
          </article>
          <article className="wojp-section-block" style={{ marginTop: 12 }}>
            <h3 className="wojp-section-block-title">
              Values「夢自信 / 未来投資 / スピードリスペクト」
            </h3>
            <p className="wojp-section-block-body">
              小さくても「できた」を積み重ねることで夢に自信が生まれる。
              今のスペックではなくこれからの可能性に投資する。
              そして、お互いの時間を尊重しながらスピード感を持って動く。
            </p>
          </article>
        </section>
      </div>
    </div>
  );
}


