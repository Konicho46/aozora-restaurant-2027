import { RESTAURANTS } from "../data/content";

export default function Header({
  theme,
  view,
  lang,
  t,
  onOpenSidebar,
  onGoHome,
  onOpenReservePicker,
  onGift,
  onChangeLang,
}) {
  const activeRestaurant = RESTAURANTS[view];
  const wordmark = activeRestaurant ? activeRestaurant.wordmark : "AOZORA";

  return (
    <header className={`site-header theme-${theme}`}>
      <div className="header-left">
        <button
          type="button"
          className="hamburger-btn"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        <nav className="lang-switch" aria-label="Language selector">
          <button
            type="button"
            className={`lang-btn ${lang === "en" ? "is-active" : ""}`}
            onClick={() => onChangeLang("en")}
          >
            EN
          </button>
          <span className="lang-sep" aria-hidden="true">
            |
          </span>
          <button
            type="button"
            className={`lang-btn ${lang === "jp" ? "is-active" : ""}`}
            onClick={() => onChangeLang("jp")}
          >
            JP
          </button>
        </nav>
      </div>

      <div className="header-center">
        <button
          type="button"
          className="brand-wordmark"
          onClick={onGoHome}
          aria-label="Return to Aozora Home"
        >
          {wordmark}
        </button>
      </div>

      <div className="header-right">
        <button type="button" className="header-action" onClick={onOpenReservePicker}>
          {t.nav.reservation}
        </button>
        <button type="button" className="header-action" onClick={onGift}>
          {t.nav.gift}
        </button>
      </div>
    </header>
  );
}
