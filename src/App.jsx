import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play } from "lucide-react";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import SlideIndicators from "./components/SlideIndicators";
import Modal from "./components/Modal";
import ReservationWidget from "./components/ReservationWidget";
import {
  formatPrice,
  I18N,
  LEGAL,
  MENUS,
  RESTAURANT_ORDER,
  RESTAURANTS,
} from "./data/content";

const EASE_LUXURY = [0.22, 1, 0.36, 1];

const slideVariants = {
  initial: { opacity: 0, scale: 1.025 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.85, ease: EASE_LUXURY },
  },
  exit: {
    opacity: 0,
    scale: 0.985,
    transition: { duration: 0.6, ease: "easeInOut" },
  },
};

const fadeUp = (delay = 0.15) => ({
  initial: { opacity: 0, y: 22 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: EASE_LUXURY },
  },
});

const HOME_SLIDES = [
  { id: "home-hero", label: "Aozora", theme: "dark" },
  { id: "home-history", label: "History", theme: "light" },
  { id: "home-founder", label: "Founder", theme: "light" },
  { id: "home-video", label: "Omakase", theme: "light" },
  { id: "home-locations", label: "Locations", theme: "dark" },
];

function buildRestaurantSlides(rest) {
  return [
    { id: `${rest.id}-hero`, label: rest.name, theme: "dark" },
    { id: `${rest.id}-story`, label: "Story", theme: "light" },
    { id: `${rest.id}-chef`, label: "Chef", theme: "light" },
    { id: `${rest.id}-video`, label: "Film", theme: "light" },
    { id: `${rest.id}-menus`, label: "Menus", theme: "light" },
    { id: `${rest.id}-recognitions`, label: "Recognitions", theme: "light" },
    { id: `${rest.id}-reservation`, label: "Reservation", theme: "light" },
    { id: `${rest.id}-locations`, label: "Locations", theme: "dark" },
  ];
}

export default function App() {
  const [view, setView] = useState("home"); // "home" | "marie" | "carlota" | "pilar"
  const [slideIndex, setSlideIndex] = useState(0);
  const [lang, setLang] = useState("en");
  const [currency, setCurrency] = useState("USD"); // "USD" | "IDR" | "JPY"
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modal, setModal] = useState(null);

  const lockRef = useRef(false);
  const wheelAccumRef = useRef(0);
  const wheelTimerRef = useRef(null);
  const touchStartYRef = useRef(0);

  const t = I18N[lang];
  const activeRestaurant = RESTAURANTS[view] || null;
  const slides = useMemo(
    () => (activeRestaurant ? buildRestaurantSlides(activeRestaurant) : HOME_SLIDES),
    [activeRestaurant]
  );
  const activeMeta = slides[slideIndex] || slides[0];

  const goToSlide = useCallback(
    (targetIdx) => {
      if (targetIdx < 0 || targetIdx >= slides.length) return;
      if (lockRef.current || targetIdx === slideIndex) return;
      lockRef.current = true;
      setSlideIndex(targetIdx);
      setTimeout(() => {
        lockRef.current = false;
      }, 750);
    },
    [slides.length, slideIndex]
  );

  const switchView = useCallback((nextView, targetSlide = 0) => {
    setSidebarOpen(false);
    setView(nextView);
    setSlideIndex(targetSlide);
    lockRef.current = true;
    setTimeout(() => {
      lockRef.current = false;
    }, 650);
  }, []);

  // Scroll-to-fade wheel, touch & keyboard navigation
  useEffect(() => {
    const onWheel = (e) => {
      if (sidebarOpen || modal) return;
      e.preventDefault();
      if (lockRef.current) return;

      wheelAccumRef.current += e.deltaY;
      clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = setTimeout(() => {
        wheelAccumRef.current = 0;
      }, 120);

      if (Math.abs(wheelAccumRef.current) > 36) {
        const dir = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        goToSlide(slideIndex + dir);
      }
    };

    const onTouchStart = (e) => {
      if (sidebarOpen || modal) return;
      touchStartYRef.current = e.touches[0].clientY;
    };

    const onTouchEnd = (e) => {
      if (sidebarOpen || modal) return;
      const deltaY = touchStartYRef.current - e.changedTouches[0].clientY;
      if (Math.abs(deltaY) > 48) {
        goToSlide(slideIndex + (deltaY > 0 ? 1 : -1));
      }
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setSidebarOpen(false);
        setModal(null);
        return;
      }
      if (sidebarOpen || modal) return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        goToSlide(slideIndex + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goToSlide(slideIndex - 1);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sidebarOpen, modal, slideIndex, goToSlide]);

  const handleOpenFinest = (item) => {
    setSidebarOpen(false);
    setModal({ type: "finest", data: item });
  };

  const renderFooter = () => (
    <footer className="slide-footer">
      <button
        type="button"
        className="footer-link"
        onClick={() => setModal({ type: "legal", data: LEGAL.cookies })}
      >
        Cookies policy
      </button>
      <button
        type="button"
        className="footer-link"
        onClick={() => setModal({ type: "legal", data: LEGAL.privacy })}
      >
        Privacy policy
      </button>
      <button
        type="button"
        className="footer-link"
        onClick={() => setModal({ type: "legal", data: LEGAL.legal })}
      >
        Legal notice
      </button>
      <span className="footer-copy">© 2026 Aozora</span>
    </footer>
  );

  const renderLocationsSlide = (currentRestId = null) => (
    <>
      <div className="slide-bg">
        <motion.img
          src="/images/bg-locations-kitchen.jpg"
          alt="Chefs working inside Aozora kitchen counter"
          initial={{ scale: 1.03 }}
          animate={{ scale: 1.1 }}
          transition={{ duration: 12, ease: "easeOut" }}
        />
        <div className="locations-scrim" />
      </div>

      <div className="slide-content locations-layout">
        <div className="locations-grid">
          {RESTAURANT_ORDER.map((id, idx) => {
            const rest = RESTAURANTS[id];
            const isCurrent = currentRestId === rest.id;
            return (
              <motion.button
                key={rest.id}
                type="button"
                className="location-card"
                {...fadeUp(0.18 + idx * 0.1)}
                onClick={() => (isCurrent ? goToSlide(0) : switchView(rest.id, 0))}
              >
                <span className="eyebrow-jp jp-accent" lang="ja">
                  {rest.kanjiLocation}
                </span>
                <h3 className="location-name">{rest.name}</h3>
                <span className="location-city">{rest.cityDisplay}</span>
                <span className="location-cta">
                  {isCurrent ? t.locations.backToTop : t.locations.explore}
                </span>
              </motion.button>
            );
          })}
        </div>

        {renderFooter()}
      </div>
    </>
  );

  const renderHomeSlide = () => {
    switch (slideIndex) {
      case 0:
        return (
          <>
            <div className="slide-bg">
              <motion.img
                src="/images/hero-aozora-counter.jpg"
                alt="Aozora hinoki wood omakase counter"
                initial={{ scale: 1.03 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 12, ease: "easeOut" }}
              />
              <div className="hero-scrim" />
            </div>
            <div className="slide-content hero-content">
              <motion.h1 className="vertical-kanji" lang="ja" {...fadeUp(0.18)}>
                <span>青</span>
                <span>空</span>
              </motion.h1>
              <motion.p className="hero-subtitle" {...fadeUp(0.32)}>
                {t.home.heroSubtitle}
              </motion.p>
              <motion.div className="hero-subtle-line" {...fadeUp(0.45)} />
            </div>
          </>
        );

      case 1:
        return (
          <div className="slide-content section-inner">
            <div className="section-heading">
              <motion.span className="eyebrow-jp jp-accent" lang="ja" {...fadeUp(0.14)}>
                {t.home.historyEyebrow}
              </motion.span>
              <motion.h2 className="section-title" {...fadeUp(0.22)}>
                {t.home.historyTitle}
              </motion.h2>
            </div>
            <motion.div className="dual-gallery" {...fadeUp(0.3)}>
              <figure className="dual-frame">
                <img
                  src="/images/history-kyoto-alley.jpg"
                  alt="Lantern-lit alley in Kyoto at twilight"
                />
              </figure>
              <figure className="dual-frame">
                <img
                  src="/images/history-matsusaka-plaque.jpg"
                  alt="Authentic Matsusaka Beef wooden plaque"
                />
              </figure>
            </motion.div>
            <motion.p className="section-copy" {...fadeUp(0.4)}>
              {t.home.historyCopy}
            </motion.p>
          </div>
        );

      case 2:
        return (
          <div className="slide-content section-inner">
            <div className="section-heading">
              <motion.span className="eyebrow-jp jp-accent" lang="ja" {...fadeUp(0.14)}>
                {t.home.founderEyebrow}
              </motion.span>
              <motion.h2 className="section-title chef-title" {...fadeUp(0.22)}>
                Masayoshi Takeshi
              </motion.h2>
              <motion.span className="chef-kana jp-accent" lang="ja" {...fadeUp(0.28)}>
                マサヨシ タケシ
              </motion.span>
            </div>
            <motion.figure className="portrait-frame" {...fadeUp(0.34)}>
              <img
                src="/images/chef-masayoshi-takeshi.jpg"
                alt="Chef Masayoshi Takeshi preparing sushi"
                className="portrait-img"
              />
            </motion.figure>
            <motion.p className="section-copy" {...fadeUp(0.42)}>
              {t.home.founderCopy}
            </motion.p>
          </div>
        );

      case 3:
        return (
          <div className="slide-content section-inner">
            <div className="section-heading">
              <motion.span className="eyebrow-jp jp-accent" lang="ja" {...fadeUp(0.14)}>
                {t.home.videoEyebrow}
              </motion.span>
              <motion.h2 className="section-title" {...fadeUp(0.22)}>
                {t.home.videoTitle}
              </motion.h2>
            </div>
            <motion.button
              type="button"
              className="video-card"
              {...fadeUp(0.3)}
              onClick={() =>
                setModal({
                  type: "video",
                  eyebrow: "おまかせ · FILM",
                  title: "The Omakase Ritual",
                  videoSrc: "/images/video-omakase-marie.webm",
                  caption: t.home.videoCaption,
                })
              }
              aria-label="Play Aozora Omakase film preview"
            >
              <video
                src="/images/video-omakase-marie.webm"
                poster="/images/video-omakase-counter.jpg"
                autoPlay
                muted
                loop
                playsInline
                className="video-thumb"
              />
              <span className="video-overlay" />
              <span className="play-btn" aria-hidden="true">
                <Play size={26} fill="currentColor" strokeWidth={1} />
              </span>
            </motion.button>
            <motion.p className="section-caption" {...fadeUp(0.4)}>
              {t.home.videoCaption}
            </motion.p>
          </div>
        );

      case 4:
        return renderLocationsSlide(null);

      default:
        return null;
    }
  };

  const renderRestaurantSlide = (rest) => {
    const storyLines = lang === "jp" ? rest.storyTitleJp : rest.storyTitleEn;
    const storyLead = lang === "jp" ? rest.storyLeadJp : rest.storyLeadEn;
    const chefCopy = lang === "jp" ? rest.chefCopyJp : rest.chefCopyEn;
    const videoTitle = lang === "jp" ? rest.videoTitleJp : rest.videoTitleEn;
    const videoCaption = lang === "jp" ? rest.videoCaptionJp : rest.videoCaptionEn;
    const recognitions = lang === "jp" ? rest.recognitionsJp : rest.recognitionsEn;

    switch (slideIndex) {
      case 0:
        return (
          <>
            <div className="slide-bg">
              <motion.img
                src={rest.heroImage}
                alt={`${rest.name} — ${rest.cityDisplay}`}
                initial={{ scale: 1.03 }}
                animate={{ scale: 1.1 }}
                transition={{ duration: 12, ease: "easeOut" }}
              />
              <div className="hero-scrim" />
            </div>
            <div className="slide-content hero-content">
              <motion.p className="hero-kanji-inline jp-accent" lang="ja" {...fadeUp(0.16)}>
                青空
              </motion.p>
              <motion.h1 className="hero-restaurant-title" {...fadeUp(0.26)}>
                {rest.name}
              </motion.h1>
              <motion.p className="hero-city" {...fadeUp(0.34)}>
                {rest.cityDisplay}
              </motion.p>
              <motion.div className="hero-links" {...fadeUp(0.42)}>
                <button type="button" className="hero-text-link" onClick={() => goToSlide(6)}>
                  {t.nav.reservation}
                </button>
                <span className="hero-link-dash">—</span>
                <button
                  type="button"
                  className="hero-text-link"
                  onClick={() => setModal({ type: "gift" })}
                >
                  {t.nav.gift}
                </button>
              </motion.div>
            </div>
          </>
        );

      case 1:
        return (
          <div className="slide-content section-inner">
            <div className="section-heading">
              <motion.span className="eyebrow-jp jp-accent" lang="ja" {...fadeUp(0.14)}>
                {t.home.historyEyebrow}
              </motion.span>
              <motion.h2 className="section-title" {...fadeUp(0.22)}>
                {storyLines[0]}
                <br />
                {storyLines[1]}
              </motion.h2>
              <motion.p className="section-lead" {...fadeUp(0.3)}>
                {storyLead}
              </motion.p>
              <motion.button
                type="button"
                className="dark-pill-btn"
                {...fadeUp(0.36)}
                onClick={() =>
                  setModal({
                    type: "video",
                    eyebrow: `映像 · ${rest.city}`,
                    title: `Inside ${rest.name}`,
                    videoSrc: rest.videoSrc,
                    caption: videoCaption,
                  })
                }
              >
                {t.restaurant.watchStory}
              </motion.button>
            </div>
            <motion.div className="dual-gallery dual-gallery-compact" {...fadeUp(0.42)}>
              <figure className="dual-frame">
                <img src="/images/history-kyoto-alley.jpg" alt="Kyoto lantern alleyway" />
              </figure>
              <figure className="dual-frame">
                <img
                  src="/images/history-matsusaka-plaque.jpg"
                  alt="Matsusaka beef official plaque"
                />
              </figure>
            </motion.div>
          </div>
        );

      case 2:
        return (
          <div className="slide-content section-inner">
            <div className="section-heading">
              <motion.span className="eyebrow-jp jp-accent" lang="ja" {...fadeUp(0.14)}>
                {t.restaurant.chefEyebrow}
              </motion.span>
              <motion.h2 className="section-title chef-title" {...fadeUp(0.22)}>
                {rest.chefName}
              </motion.h2>
              <motion.span className="chef-kana jp-accent" lang="ja" {...fadeUp(0.28)}>
                {rest.chefKana}
              </motion.span>
            </div>
            <motion.figure className="portrait-frame" {...fadeUp(0.34)}>
              <img src={rest.chefImage} alt={rest.chefName} className="portrait-img" />
            </motion.figure>
            <motion.p className="section-copy" {...fadeUp(0.42)}>
              {chefCopy}
            </motion.p>
          </div>
        );

      case 3:
        return (
          <div className="slide-content section-inner">
            <div className="section-heading">
              <motion.span className="eyebrow-jp jp-accent" lang="ja" {...fadeUp(0.14)}>
                {t.restaurant.videoEyebrow}
              </motion.span>
              <motion.h2 className="section-title" {...fadeUp(0.22)}>
                {videoTitle}
              </motion.h2>
            </div>
            <motion.button
              type="button"
              className="video-card"
              {...fadeUp(0.3)}
              onClick={() =>
                setModal({
                  type: "video",
                  eyebrow: `映像 · ${rest.city}`,
                  title: `Inside ${rest.name}`,
                  videoSrc: rest.videoSrc,
                  caption: videoCaption,
                })
              }
              aria-label={`Play ${rest.name} film preview`}
            >
              <video
                src={rest.videoSrc}
                poster="/images/video-omakase-counter.jpg"
                autoPlay
                muted
                loop
                playsInline
                className="video-thumb"
              />
              <span className="video-overlay" />
              <span className="play-btn" aria-hidden="true">
                <Play size={26} fill="currentColor" strokeWidth={1} />
              </span>
            </motion.button>
            <motion.p className="section-caption" {...fadeUp(0.4)}>
              {videoCaption}
            </motion.p>
          </div>
        );

      case 4:
        return (
          <div className="slide-content section-inner section-wide">
            <div className="section-heading">
              <motion.span className="eyebrow-jp jp-accent" lang="ja" {...fadeUp(0.14)}>
                {t.restaurant.menuEyebrow}
              </motion.span>
              <motion.h2 className="section-title" {...fadeUp(0.22)}>
                {t.restaurant.menuTitle}
              </motion.h2>

              <motion.div
                className="currency-switch"
                role="group"
                aria-label="Select currency"
                {...fadeUp(0.28)}
              >
                {["USD", "IDR", "JPY"].map((code) => (
                  <button
                    key={code}
                    type="button"
                    className={`currency-btn ${currency === code ? "is-active" : ""}`}
                    onClick={() => setCurrency(code)}
                  >
                    {code === "USD" ? "USD ($)" : code === "IDR" ? "IDR (Rp)" : "JPY (¥)"}
                  </button>
                ))}
              </motion.div>
            </div>

            <div className="menu-grid">
              {MENUS.map((menu, i) => (
                <motion.button
                  key={menu.id}
                  type="button"
                  className="menu-card"
                  {...fadeUp(0.26 + i * 0.08)}
                  onClick={() => setModal({ type: "menu", data: menu })}
                >
                  <h3 className="menu-name">{menu.name}</h3>
                  <div className="menu-img-wrap">
                    <img src={menu.image} alt={menu.title} />
                  </div>
                  <p className="menu-desc">{lang === "jp" ? menu.descJp : menu.descEn}</p>
                  <span className="menu-price">{formatPrice(menu.priceUsd, currency)}</span>
                </motion.button>
              ))}
            </div>
          </div>
        );

      case 5:
        return (
          <div className="slide-content section-inner">
            <div className="section-heading">
              <motion.span className="eyebrow-jp jp-accent" lang="ja" {...fadeUp(0.14)}>
                {t.restaurant.recEyebrow}
              </motion.span>
              <motion.h2 className="section-title" {...fadeUp(0.22)}>
                {t.restaurant.recTitle}
              </motion.h2>
            </div>
            <motion.ul className="recognition-list" {...fadeUp(0.32)}>
              {recognitions.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </motion.ul>
          </div>
        );

      case 6:
        return (
          <div className="slide-content section-inner">
            <div className="section-heading">
              <motion.span className="eyebrow-jp jp-accent" lang="ja" {...fadeUp(0.14)}>
                {t.restaurant.resEyebrow} · {rest.city}
              </motion.span>
              <motion.h2 className="section-title" {...fadeUp(0.22)}>
                {t.restaurant.resTitle}
              </motion.h2>
            </div>
            <motion.div
              style={{ width: "100%", display: "flex", justifyContent: "center" }}
              {...fadeUp(0.32)}
            >
              <ReservationWidget
                t={t}
                restaurantName={rest.name}
                cityDisplay={rest.cityDisplay}
              />
            </motion.div>
          </div>
        );

      case 7:
        return renderLocationsSlide(rest.id);

      default:
        return null;
    }
  };

  return (
    <>
      <Header
        theme={activeMeta.theme}
        view={view}
        lang={lang}
        t={t}
        onOpenSidebar={() => setSidebarOpen(true)}
        onGoHome={() => switchView("home", 0)}
        onOpenReservePicker={() => setModal({ type: "reserve-picker" })}
        onGift={() => setModal({ type: "gift" })}
        onChangeLang={setLang}
      />

      <Sidebar
        isOpen={sidebarOpen}
        lang={lang}
        currency={currency}
        t={t}
        onClose={() => setSidebarOpen(false)}
        onSelectView={switchView}
        onOpenFinest={handleOpenFinest}
        onChangeLang={setLang}
        onChangeCurrency={setCurrency}
      />

      <SlideIndicators
        slides={slides}
        currentSlide={slideIndex}
        theme={activeMeta.theme}
        onSelect={goToSlide}
      />

      <AnimatePresence>
        {slideIndex === 0 && (
          <motion.button
            type="button"
            className="scroll-cue"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.88 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => goToSlide(1)}
            aria-label="Scroll to next section"
          >
            <span className="scroll-cue-text">{t.cue.scroll}</span>
            <span className="scroll-cue-line" />
          </motion.button>
        )}
      </AnimatePresence>

      <main className="stage">
        <AnimatePresence mode="sync">
          <motion.section
            key={activeMeta.id}
            className="slide"
            variants={slideVariants}
            initial="initial"
            animate="animate"
            exit="exit"
          >
            {activeRestaurant ? renderRestaurantSlide(activeRestaurant) : renderHomeSlide()}
          </motion.section>
        </AnimatePresence>
      </main>

      <Modal
        modal={modal}
        currency={currency}
        t={t}
        onClose={() => setModal(null)}
        onSelectRestaurantReserve={(restId) => switchView(restId, 6)}
      />
    </>
  );
}
