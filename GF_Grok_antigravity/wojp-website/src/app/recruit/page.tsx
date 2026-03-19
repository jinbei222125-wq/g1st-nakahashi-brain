import Link from "next/link";

export const metadata = {
  title: "採用情報 | 株式会社W.O.JP",
};

type Job = {
  id: number;
  title: string;
  location: string;
  category: string;
  note: string;
};

const JOBS: Job[] = [
  {
    id: 1,
    title: "【未経験】ゲームQA/テストプレイヤー",
    location: "TOKYO渋谷",
    category: "Creative",
    note: "ゲームが好きな方歓迎/研修あり",
  },
  {
    id: 2,
    title: "【未経験】アニメ/ゲーム動画編集アシスタント",
    location: "TOKYO渋谷",
    category: "Creative",
    note: "ポートフォリオ不要/基礎からレクチャー",
  },
  {
    id: 3,
    title: "【未経験】Webコーダー/更新運用スタッフ",
    location: "OSAKA LINKS UMEDA",
    category: "Creative",
    note: "HTML/CSSから学べる研修つき",
  },
  {
    id: 4,
    title: "【未経験】ITエンジニア研修生(Java/PHP)",
    location: "TOKYO渋谷 / リモート一部可",
    category: "IT Engineering",
    note: "文系歓迎/基礎研修3ヶ月",
  },
  {
    id: 5,
    title: "【未経験】インフラエンジニア(AWS)",
    location: "NAGOYAセントラルタワーズ",
    category: "IT Engineering",
    note: "クラウドに興味があればOK",
  },
  {
    id: 6,
    title: "【未経験】スマホアプリ開発サポート",
    location: "FUKUOKA WeWork大名",
    category: "IT Engineering",
    note: "アプリが好きな方歓迎",
  },
  {
    id: 7,
    title: "【未経験】総合職（営業/キャリアアドバイザー候補）",
    location: "本社新宿",
    category: "Recruitment",
    note: "人と話すことが好きな方",
  },
  {
    id: 8,
    title: "【未経験】カスタマーサポート/事務スタッフ",
    location: "SENDAIイーストゲート",
    category: "Recruitment",
    note: "PC操作に抵抗がなければOK",
  },
  {
    id: 9,
    title: "【未経験】Uターン歓迎/地域密着型キャリアアドバイザー",
    location: "全国主要都市",
    category: "Recruitment",
    note: "地元で働きたい方をサポート",
  },
  {
    id: 10,
    title: "【未経験】クリエイティブ×エンジニア ハイブリッド職",
    location: "TOKYO渋谷",
    category: "Creative / IT",
    note: "デザインもコードも触ってみたい方向け",
  },
];

export default function RecruitPage() {
  return (
    <div className="wojp-page-shell">
      <div className="wojp-section-layout">
        <header className="wojp-section-header-main">
          <p className="wojp-section-eyebrow">Recruit</p>
          <h1 className="wojp-section-heading">未経験20代のための採用情報</h1>
          <p className="wojp-section-lead">
            学歴・職歴よりも、「これからどうなりたいか」。
            未経験からの挑戦を前提にしたポジションを中心にご案内しています。
          </p>
        </header>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Jobs</p>
              <h2 className="wojp-section-title">未経験向け求人一覧</h2>
            </div>
          </div>
          <div className="wojp-recruit-list">
            {JOBS.map((job) => (
              <article key={job.id} className="wojp-recruit-card">
                <h3 className="wojp-recruit-title">{job.title}</h3>
                <div className="wojp-recruit-meta">
                  <span>{job.location}</span>
                  <span>{job.category}</span>
                  <span>{job.note}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Training</p>
              <h2 className="wojp-section-title">研修について</h2>
            </div>
          </div>
          <article className="wojp-section-block">
            <h3 className="wojp-section-block-title">未経験スタートを前提にした研修設計</h3>
            <p className="wojp-section-block-body">
              いきなり高度な知識を詰め込むのではなく、「ワクワクできるところ」から段階的にステップアップしていく研修です。
            </p>
            <ul className="wojp-bullet-list">
              <li>基礎理解：業界や職種の全体像を知る</li>
              <li>スキル習得：実務で使うツール/言語に触れる</li>
              <li>実務トレーニング：小さなタスクから実際の案件に近い内容へ</li>
            </ul>
          </article>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Entry</p>
              <h2 className="wojp-section-title">応募フォーム</h2>
            </div>
          </div>
          <form
            className="wojp-form"
            onSubmit={(e) => {
              e.preventDefault();
              alert("送信が完了しました。担当者よりご連絡いたします。");
            }}
          >
            <div className="wojp-form-row">
              <label className="wojp-form-label">
                お名前 <span style={{ color: "#f97316" }}>※必須</span>
              </label>
              <input className="wojp-form-input" name="name" required />
            </div>
            <div className="wojp-form-row">
              <label className="wojp-form-label">
                メールアドレス <span style={{ color: "#f97316" }}>※必須</span>
              </label>
              <input className="wojp-form-input" type="email" name="email" required />
            </div>
            <div className="wojp-form-row">
              <label className="wojp-form-label">希望職種・興味のある分野</label>
              <select className="wojp-form-select" name="interest">
                <option value="">選択してください</option>
                <option value="creative">Creative（ゲーム/アニメ/Webなど）</option>
                <option value="engineering">IT Engineering（エンジニア）</option>
                <option value="recruitment">Recruitment（営業/事務/CSなど）</option>
                <option value="not-sure">まだ決めていない/相談したい</option>
              </select>
            </div>
            <div className="wojp-form-row">
              <label className="wojp-form-label">
                メッセージ <span style={{ color: "#f97316" }}>※必須</span>
              </label>
              <textarea className="wojp-form-textarea" name="message" required />
              <p className="wojp-form-note">
                これまでのご経験や、今気になっていることを自由にお書きください。
                「やりたいことが分からない」でも大歓迎です。
              </p>
            </div>
            <div className="wojp-form-actions">
              <button type="submit" className="wojp-btn-primary wojp-form-submit">
                この内容で送信する
              </button>
            </div>
          </form>
          <p className="wojp-section-lead" style={{ marginTop: 10, fontSize: 11 }}>
            ※送信いただいた内容は採用活動の目的以外では利用いたしません。
          </p>
        </section>

        <section className="wojp-main-section">
          <p className="wojp-section-lead">
            まずは話を聞いてみたい方は、
            <Link href="/contact">お問い合わせページ</Link>
            からのご連絡も歓迎です。
          </p>
        </section>
      </div>
    </div>
  );
}


