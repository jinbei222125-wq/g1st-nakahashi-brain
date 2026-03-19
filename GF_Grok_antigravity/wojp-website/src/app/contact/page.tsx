export const metadata = {
  title: "お問い合わせ | 株式会社W.O.JP",
};

export default function ContactPage() {
  return (
    <div className="wojp-page-shell">
      <div className="wojp-section-layout">
        <header className="wojp-section-header-main">
          <p className="wojp-section-eyebrow">Contact</p>
          <h1 className="wojp-section-heading">お問い合わせ</h1>
          <p className="wojp-section-lead">
            事業内容・採用・取材のご相談など、お気軽にご連絡ください。
            「まずは話を聞いてみたい」という段階でも大歓迎です。
          </p>
        </header>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Form</p>
              <h2 className="wojp-section-title">お問い合わせフォーム</h2>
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
              <label className="wojp-form-label">お問い合わせ種別</label>
              <select className="wojp-form-select" name="type">
                <option value="">選択してください</option>
                <option value="recruit">採用について</option>
                <option value="business">事業・協業のご相談</option>
                <option value="media">取材・メディアのご相談</option>
                <option value="other">その他</option>
              </select>
            </div>
            <div className="wojp-form-row">
              <label className="wojp-form-label">
                メッセージ <span style={{ color: "#f97316" }}>※必須</span>
              </label>
              <textarea className="wojp-form-textarea" name="message" required />
            </div>
            <div className="wojp-form-actions">
              <button type="submit" className="wojp-btn-primary wojp-form-submit">
                この内容で送信する
              </button>
            </div>
          </form>
        </section>

        <section className="wojp-main-section">
          <div className="wojp-section-header">
            <div>
              <p className="wojp-section-eyebrow">Offices</p>
              <h2 className="wojp-section-title">拠点マップ</h2>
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
      </div>
    </div>
  );
}


