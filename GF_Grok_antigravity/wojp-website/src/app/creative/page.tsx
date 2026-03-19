import Link from "next/link";

export const metadata = {
  title: "Creative事業 | 株式会社W.O.JP",
};

export default function CreativePage() {
  return (
    <div className="wojp-page-shell">
      <div className="wojp-section-layout">
        <header className="wojp-section-header-main">
          <p className="wojp-section-eyebrow">Creative</p>
          <h1 className="wojp-section-heading">「好き」を仕事にする、最初の扉。</h1>
          <p className="wojp-section-lead">
            ゲーム、アニメ、Webデザイン…。独自研修で趣味をプロへ。QAからUI/UXへ。
            「未経験だけど、クリエイティブに関わりたい」という20代のための事業です。
          </p>
        </header>

        <section className="wojp-section-grid-two">
          <article className="wojp-section-block">
            <h2 className="wojp-section-block-title">事業詳細</h2>
            <p className="wojp-section-block-body">
              ゲーム・アニメ・Webなどのコンテンツ領域で、QA（テスト）・動画編集・Webコーディング・グラフィック制作のプロジェクトに参画。
              未経験からでも入りやすいポジションからスタートし、段階的にUI/UXやディレクションへキャリアアップしていきます。
            </p>
            <ul className="wojp-bullet-list">
              <li>ゲーム・アプリのQA（テストプレイ/品質チェック）</li>
              <li>アニメ/ゲーム関連の動画編集・サムネイル制作</li>
              <li>Webサイトのコーディング/更新運用</li>
              <li>バナー/キービジュアルなどのグラフィック制作</li>
            </ul>
          </article>

          <aside className="wojp-section-block">
            <h2 className="wojp-section-block-title">ステップアップイメージ</h2>
            <ul className="wojp-bullet-list">
              <li>Step1. QAや簡単な編集からスタート（業務の流れを知る）</li>
              <li>Step2. 小さな案件の担当者として、1つの作品を任される</li>
              <li>Step3. UI/UXデザインやディレクションへキャリアアップ</li>
            </ul>
            <p className="wojp-section-block-body" style={{ marginTop: 8 }}>
              「ワクワクする作品づくりに関わりたい」「好きなものを仕事にしたい」。
              その気持ちを、実務経験に変えていくのがCreative事業です。
            </p>
          </aside>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Projects</p>
              <h2 className="wojp-section-title">具体的なプロジェクト例</h2>
            </div>
          </div>
          <div className="wojp-card-grid">
            <article className="wojp-card">
              <div className="wojp-chip">QA</div>
              <h3 className="wojp-card-title">ゲームQA / アプリテスト</h3>
              <p className="wojp-card-body">
                リリース前のゲーム・アプリをプレイしながら、不具合やUIの違和感をチェック。
                仕様書の読み方から報告書の書き方まで、基礎からレクチャーします。
              </p>
            </article>
            <article className="wojp-card">
              <div className="wojp-chip">動画編集</div>
              <h3 className="wojp-card-title">YouTube/広告動画編集</h3>
              <p className="wojp-card-body">
                素材のカット・テロップ・BGM挿入からスタート。徐々に企画や構成にも関わり、視聴維持率を意識した編集スキルを磨いていきます。
              </p>
            </article>
            <article className="wojp-card">
              <div className="wojp-chip">Web/Graphic</div>
              <h3 className="wojp-card-title">Webコーディング &amp; グラフィック</h3>
              <p className="wojp-card-body">
                LPやコーポレートサイトのコーディングから、バナー/サムネイルなどのグラフィック制作まで。
                デザインツールの使い方も研修から学べます。
              </p>
            </article>
          </div>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Entry</p>
              <h2 className="wojp-section-title">「自分にもできるかも」と思ったら</h2>
            </div>
          </div>
          <p className="wojp-section-lead">
            ポートフォリオがなくても大丈夫。「どんなジャンルが好きか」「どんな働き方をしたいか」から一緒に整理していきます。
          </p>
          <div style={{ marginTop: 14 }}>
            <Link href="/recruit" className="wojp-btn-primary">
              未経験からCreativeに挑戦する
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}


