import Link from "next/link";

export const metadata = {
  title: "Recruitment事業 | 株式会社W.O.JP",
};

export default function RecruitmentPage() {
  return (
    <div className="wojp-page-shell">
      <div className="wojp-section-layout">
        <header className="wojp-section-header-main">
          <p className="wojp-section-eyebrow">Recruitment</p>
          <h1 className="wojp-section-heading">場所職種制限なしの、未経験特化リクルート。</h1>
          <p className="wojp-section-lead">
            全国全職種、未経験20代特化。全47都道府県/Uターン/全職種。
            「どこで・どう働きたいか」を一緒に考え、最初の一歩からキャリアを設計します。
          </p>
        </header>

        <section className="wojp-section-grid-two">
          <article className="wojp-section-block">
            <h2 className="wojp-section-block-title">事業詳細</h2>
            <p className="wojp-section-block-body">
              営業・事務・販売・カスタマーサポートなど、未経験から挑戦しやすいポジションを中心に、
              全国の企業と連携してキャリアの選択肢を広げています。
            </p>
            <ul className="wojp-bullet-list">
              <li>全国の企業と連携した未経験歓迎ポジションの紹介</li>
              <li>Uターン・地元就職・都市部チャレンジなど働く場所から一緒に検討</li>
              <li>入社前のキャリア相談/入社後のフォロー面談</li>
            </ul>
          </article>

          <aside className="wojp-section-block">
            <h2 className="wojp-section-block-title">特徴</h2>
            <ul className="wojp-bullet-list">
              <li>全47都道府県対応</li>
              <li>Uターン・Iターン歓迎</li>
              <li>営業/事務/販売/カスタマーサポートなど全職種カバー</li>
            </ul>
            <p className="wojp-section-block-body" style={{ marginTop: 8 }}>
              「どこで・誰と・何をしたいか」。一人で考えると迷ってしまう部分も、キャリアアドバイザーが一緒に整理していきます。
            </p>
          </aside>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Step Up</p>
              <h2 className="wojp-section-title">読み進めたくなるステップ設計</h2>
            </div>
          </div>
          <ul className="wojp-bullet-list">
            <li>Step1. 「今の自分」と「なりたい姿」を言語化するキャリア面談</li>
            <li>Step2. 働く場所・働き方・職種の候補を一緒にピックアップ</li>
            <li>Step3. 応募書類/面接対策サポート</li>
            <li>Step4. 入社後フォロー（ギャップのすり合わせ・キャリアの再設計）</li>
          </ul>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Entry</p>
              <h2 className="wojp-section-title">まずは、話すところから。</h2>
            </div>
          </div>
          <p className="wojp-section-lead">
            「何がしたいか分からない」「やりたいことが多すぎて決められない」。
            そんな状態からの相談、大歓迎です。
          </p>
          <div style={{ marginTop: 14 }}>
            <Link href="/recruit" className="wojp-btn-primary">
              未経験向け求人を見てみる
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}


