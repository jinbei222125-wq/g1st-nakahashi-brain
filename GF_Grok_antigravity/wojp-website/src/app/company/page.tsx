import Link from "next/link";

export const metadata = {
  title: "会社情報 | 株式会社W.O.JP",
};

export default function CompanyPage() {
  return (
    <div className="wojp-page-shell">
      <div className="wojp-section-layout">
        <header className="wojp-section-header-main">
          <p className="wojp-section-eyebrow">Company</p>
          <h1 className="wojp-section-heading">株式会社W.O.JP 会社情報</h1>
          <p className="wojp-section-lead">
            未経験を最強の武器に変える投資企業として、20代の挑戦に本気でコミットします。
          </p>
        </header>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">MVV</p>
              <h2 className="wojp-section-title">Mission / Vision / Values</h2>
            </div>
          </div>
          <div className="wojp-mvv-grid">
            <div className="wojp-mvv-card">
              <div className="wojp-mvv-label">Mission</div>
              <div className="wojp-mvv-main">未経験を最強の武器へ</div>
              <p className="wojp-mvv-sub">
                経験や学歴がないことを「ハンデ」ではなく「武器」に変える。
                挑戦したい20代の「これから」に投資し、長期的なキャリアの選択肢を増やしていきます。
              </p>
            </div>
            <div className="wojp-mvv-card">
              <div className="wojp-mvv-label">Vision</div>
              <div className="wojp-mvv-main">挑戦者の投資家</div>
              <p className="wojp-mvv-sub">
                企業としての利益だけでなく、「人への投資」を最優先に考える存在であり続ける。
                採用・研修・配属・キャリアチェンジまで、挑戦者に寄り添う投資家でありたいと考えています。
              </p>
            </div>
            <div className="wojp-mvv-card">
              <div className="wojp-mvv-label">Values</div>
              <div className="wojp-mvv-main">夢自信 / 未来投資 / スピードリスペクト</div>
              <p className="wojp-mvv-sub">
                夢自信: 小さな成功体験から自信を育てる。
                未来投資: 今のスペックよりもこれからの可能性を重視する。
                スピードリスペクト: 行動の速さとお互いの時間を大切にする。
              </p>
            </div>
          </div>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Offices</p>
              <h2 className="wojp-section-title">拠点一覧</h2>
            </div>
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

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Profile</p>
              <h2 className="wojp-section-title">代表プロフィール</h2>
            </div>
          </div>
          <article className="wojp-section-block">
            <h3 className="wojp-section-block-title">26歳代表 / 大学中退からの起業</h3>
            <p className="wojp-section-block-body">
              「夢を持てと言われても自信ない…」。
              学生時代の自分はまさにそうでした。大学を中退し、職人の世界・営業職を経験しながら、
              「結果でひっくり返すしかない」と思い行動を続けた結果、起業に至りました。
            </p>
            <p className="wojp-section-block-body" style={{ marginTop: 8 }}>
              学歴やこれまでの経歴よりも、「ここからどう動くか」。
              当時の自分のように迷っている20代にとって、もう一度やり直せる「挑戦の場所」をつくりたい。
              それが株式会社W.O.JPの原点です。
            </p>
            <div style={{ marginTop: 12 }}>
              <Link href="/message" className="wojp-btn-secondary">
                代表メッセージを読む
              </Link>
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}


