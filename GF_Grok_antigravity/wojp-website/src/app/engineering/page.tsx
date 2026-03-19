import Link from "next/link";

export const metadata = {
  title: "IT Engineering事業 | 株式会社W.O.JP",
};

export default function EngineeringPage() {
  return (
    <div className="wojp-page-shell">
      <div className="wojp-section-layout">
        <header className="wojp-section-header-main">
          <p className="wojp-section-eyebrow">IT Engineering</p>
          <h1 className="wojp-section-heading">未経験からエンジニアへ。</h1>
          <p className="wojp-section-lead">
            AI/DX/クラウド。まずは言語習得から、インフラ/アプリ開発へ。
            「手に職」を持ちたい20代未経験に向けたエンジニア育成事業です。
          </p>
        </header>

        <section className="wojp-section-grid-two">
          <article className="wojp-section-block">
            <h2 className="wojp-section-block-title">事業詳細</h2>
            <p className="wojp-section-block-body">
              Java・PHP・Pythonを中心としたバックエンド開発、AWSを活用したインフラ構築、スマホアプリ開発など、
              ITエンジニアとしての土台づくりからキャリアアップまで一貫してサポートします。
            </p>
            <ul className="wojp-bullet-list">
              <li>Java/PHP/Pythonを用いたWebアプリケーション開発</li>
              <li>AWSを活用したインフラ構築・運用補助</li>
              <li>スマホアプリ（iOS/Android）の開発補助</li>
              <li>AI/DX領域のデータ処理・ツール開発</li>
            </ul>
          </article>

          <aside className="wojp-section-block">
            <h2 className="wojp-section-block-title">ステップアップイメージ</h2>
            <ul className="wojp-bullet-list">
              <li>Step1. 研修でプログラミングの基礎を習得</li>
              <li>Step2. テスター/保守運用など、入り口ポジションで経験を積む</li>
              <li>Step3. 開発メンバーとして要件定義〜設計にも関わる</li>
            </ul>
            <p className="wojp-section-block-body" style={{ marginTop: 8 }}>
              「文系だけどITに挑戦したい」「エンジニアに興味があるけど何から始めればいいか分からない」。
              そんな状態からでも、一歩ずつステップアップできるカリキュラムを用意しています。
            </p>
          </aside>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Fields</p>
              <h2 className="wojp-section-title">対応領域</h2>
            </div>
          </div>
          <div className="wojp-card-grid">
            <article className="wojp-card">
              <div className="wojp-chip">Backend</div>
              <h3 className="wojp-card-title">Java / PHP / Python</h3>
              <p className="wojp-card-body">
                Webサービスや業務システムなど、実務で使われる言語からスタート。
                チーム開発の進め方も研修とプロジェクトの中で学びます。
              </p>
            </article>
            <article className="wojp-card">
              <div className="wojp-chip">Cloud</div>
              <h3 className="wojp-card-title">AWS / インフラ</h3>
              <p className="wojp-card-body">
                サーバー構築やネットワークの基礎から、クラウド環境の運用補助まで。
                将来的にインフラエンジニアを目指したい方の入り口としても最適です。
              </p>
            </article>
            <article className="wojp-card">
              <div className="wojp-chip">App</div>
              <h3 className="wojp-card-title">スマホアプリ</h3>
              <p className="wojp-card-body">
                iOS/Androidアプリのテストや実装補助からスタート。
                モバイルならではのUI/UXや開発プロセスにも触れていきます。
              </p>
            </article>
          </div>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Entry</p>
              <h2 className="wojp-section-title">「今はゼロだけど、手に職を持ちたい」あなたへ</h2>
            </div>
          </div>
          <p className="wojp-section-lead">
            文系・フリーター・異業種からのチャレンジも歓迎。
            ゼロからのスタートを前提に、一人ひとりのペースで学べる環境を整えています。
          </p>
          <div style={{ marginTop: 14 }}>
            <Link href="/recruit" className="wojp-btn-primary">
              未経験からエンジニアに挑戦する
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}


