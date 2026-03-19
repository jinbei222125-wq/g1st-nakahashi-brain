import Link from "next/link";

const REPRESENTATIVE_MESSAGE =
  "夢を持てと言われても自信ない…私は大学中退職人営業から起業。結果でひっくり返せ。ここで自信を手に入れよう。";

export default function Home() {
  return (
    <div className="wojp-page-shell">
      <section className="wojp-hero">
        <div>
          <div className="wojp-hero-pill">
            <span className="wojp-hero-pill-dot" />
            <span>20代・未経験からの挑戦を、企業が本気で投資する。</span>
          </div>
          <h1 className="wojp-hero-title">
            株式会社W.O.JPは、
            <span>「未経験」を最強の武器</span>
            に変える投資企業です。
          </h1>
          <p className="wojp-hero-lead">
            ゲーム・アニメ・Web・ITエンジニア・全国の仕事。
            学歴や経験より「これから」。20代未経験にフルコミットし、挑戦の1歩目からキャリアを一緒に設計します。
          </p>
          <div className="wojp-hero-quote">
            <div className="wojp-hero-quote-label">代表メッセージ（26歳・大学中退）</div>
            <p>{REPRESENTATIVE_MESSAGE}</p>
          </div>
          <div className="wojp-hero-ctas">
            <Link href="/recruit" className="wojp-btn-primary">
              未経験から応募する
              <span>→</span>
            </Link>
            <Link href="/message" className="wojp-btn-secondary">
              代表のストーリーを見る
            </Link>
          </div>
          <p className="wojp-hero-subnote">
            ※株式会社W.O.JPは、未経験20代の長期的なキャリア投資・育成を前提とした採用を行っています。
          </p>
        </div>

        <div className="wojp-hero-visual wojp-scroll-fade">
          <div className="wojp-hero-badge-grid">
            <div className="wojp-hero-badge">
              <div className="wojp-hero-badge-label">未経験からの挑戦</div>
              <div className="wojp-hero-badge-main">Creative / IT / Recruitment</div>
              <div className="wojp-hero-badge-sub">
                「好き」から始めるゲーム・アニメ・Web。
                QAや動画編集からUI/UXデザイン・ディレクションへ。
              </div>
            </div>
            <div className="wojp-hero-badge">
              <div className="wojp-hero-badge-label">投資 / 育成</div>
              <div className="wojp-hero-badge-main">Mission「未経験を最強の武器へ」</div>
              <div className="wojp-hero-badge-sub">
                Vision「挑戦者の投資家」。20代の時間に、本気で投資する組織です。
              </div>
            </div>
          </div>
          <div className="wojp-hero-tagline">
            <span>Step1. ワクワクで選ぶ</span>
            <span>Step2. 実務で鍛える</span>
            <span>Step3. 市場価値を上げる</span>
          </div>
        </div>
      </section>

      <section className="wojp-main-section">
        <div className="wojp-section-header">
          <div>
            <div className="wojp-section-eyebrow">事業紹介</div>
            <h2 className="wojp-section-title">「好き」と「手に職」、両方を取りにいく3つの事業</h2>
          </div>
          <p className="wojp-section-caption">
            すべて「未経験からの挑戦」を前提に設計。研修→実務プロジェクト→キャリア設計まで、ステップで伴走します。
          </p>
        </div>

        <div className="wojp-card-grid">
          <article className="wojp-card">
            <div className="wojp-chip">Creative</div>
            <h3 className="wojp-card-title">「好き」を仕事にする、最初の扉。</h3>
            <p className="wojp-card-body">
              ゲーム、アニメ、Webデザイン…。独自研修で趣味をプロへ。QAからUI/UXへステップアップしながら、動画編集やグラフィック制作など、クリエイティブの現場で経験を積みます。
            </p>
            <div className="wojp-tag-row">
              <span className="wojp-tag">QA</span>
              <span className="wojp-tag">動画編集</span>
              <span className="wojp-tag">Webコーディング</span>
              <span className="wojp-tag">グラフィック</span>
            </div>
            <div style={{ marginTop: 10 }}>
              <Link href="/creative" className="wojp-btn-secondary">
                具体的なプロジェクトを見る
              </Link>
            </div>
          </article>

          <article className="wojp-card">
            <div className="wojp-chip">IT Engineering</div>
            <h3 className="wojp-card-title">「未経験からエンジニアへ」。</h3>
            <p className="wojp-card-body">
              AI / DX / クラウド。基礎となる言語習得から、インフラ・アプリ開発へ。Java・PHP・Python・AWS・スマホアプリなど、段階的にスキルの幅を広げていきます。
            </p>
            <div className="wojp-tag-row">
              <span className="wojp-tag">Java</span>
              <span className="wojp-tag">PHP</span>
              <span className="wojp-tag">Python</span>
              <span className="wojp-tag">AWS</span>
              <span className="wojp-tag">スマホアプリ</span>
            </div>
            <div style={{ marginTop: 10 }}>
              <Link href="/engineering" className="wojp-btn-secondary">
                エンジニアへのステップを見る
              </Link>
            </div>
          </article>

          <article className="wojp-card">
            <div className="wojp-chip">Recruitment</div>
            <h3 className="wojp-card-title">「場所職種制限なし」のキャリア設計。</h3>
            <p className="wojp-card-body">
              全国全職種、未経験20代特化。全47都道府県・Uターンも歓迎。あなたの「これから」をベースに、営業・事務・販売・カスタマーサポートなど、最初の一歩を一緒に選びます。
            </p>
            <div className="wojp-tag-row">
              <span className="wojp-tag">全47都道府県</span>
              <span className="wojp-tag">Uターン歓迎</span>
              <span className="wojp-tag">全職種OK</span>
            </div>
            <div style={{ marginTop: 10 }}>
              <Link href="/recruitment" className="wojp-btn-secondary">
                全国のキャリア事例を見る
              </Link>
            </div>
          </article>
        </div>
      </section>

      <section className="wojp-main-section">
        <div className="wojp-section-header">
          <div>
            <div className="wojp-section-eyebrow">MVV</div>
            <h2 className="wojp-section-title">Mission / Vision / Values</h2>
          </div>
          <p className="wojp-section-caption">
            「未経験からの挑戦」「ワクワク感」「投資/育成」の3つを、事業と組織づくりの軸に据えています。
          </p>
        </div>
        <div className="wojp-mvv-grid">
          <div className="wojp-mvv-card">
            <div className="wojp-mvv-label">Mission</div>
            <div className="wojp-mvv-main">未経験を最強の武器へ</div>
            <p className="wojp-mvv-sub">
              経験や肩書きではなく、「これからやりたい」「チャレンジしたい」という意志に投資する。
              未経験だからこそ広げられる選択肢を、一緒に形にしていきます。
            </p>
          </div>
          <div className="wojp-mvv-card">
            <div className="wojp-mvv-label">Vision</div>
            <div className="wojp-mvv-main">挑戦者の投資家</div>
            <p className="wojp-mvv-sub">
              「人」に本気で投資する会社であり続ける。採用して終わりではなく、研修・配属・キャリアチェンジまで長期的に伴走するパートナーでありたいと考えています。
            </p>
          </div>
          <div className="wojp-mvv-card">
            <div className="wojp-mvv-label">Values</div>
            <div className="wojp-mvv-main">夢自信 / 未来投資 / スピードリスペクト</div>
            <p className="wojp-mvv-sub">
              「夢自信」:小さな成功体験から自己肯定感を育てる。「未来投資」:今のスペックよりこれからを重視。「スピードリスペクト」:行動の速さとお互いの時間を尊重します。
            </p>
          </div>
        </div>
      </section>

      <section className="wojp-main-section">
        <div className="wojp-section-header">
          <div>
            <div className="wojp-section-eyebrow">拠点</div>
            <h2 className="wojp-section-title">どこからでも、挑戦できる。</h2>
          </div>
          <p className="wojp-section-caption">
            本社新宿を中心に、主要5都市に拠点を展開。オンラインとオフラインを組み合わせて、全国の20代とつながります。
          </p>
        </div>

        <div className="wojp-locations">
          <div className="wojp-locations-map">
            本社新宿 / TOKYO渋谷 / OSAKA LINKS UMEDA / NAGOYAセントラルタワーズ / FUKUOKA
            WeWork大名 / SENDAIイーストゲート
          </div>
          <div className="wojp-locations-list">
            <span className="wojp-location-pill">本社：東京都新宿区</span>
            <span className="wojp-location-pill">TOKYO：渋谷</span>
            <span className="wojp-location-pill">OSAKA：LINKS UMEDA</span>
            <span className="wojp-location-pill">NAGOYA：セントラルタワーズ</span>
            <span className="wojp-location-pill">FUKUOKA：WeWork大名</span>
            <span className="wojp-location-pill">SENDAI：イーストゲート</span>
          </div>
        </div>
      </section>
    </div>
  );
}
