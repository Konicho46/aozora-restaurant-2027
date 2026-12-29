import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { FINEST_ITEMS, RESTAURANT_ORDER, RESTAURANTS } from "../data/content";

const itemVariants = {
  hidden: { opacity: 0, x: -18 },
  visible: (i) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.08 + i * 0.055,
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export default function Sidebar({
  isOpen,
  lang,
  currency,
  t,
  onClose,
  onSelectView,
  onOpenFinest,
  onChangeLang,
  onChangeCurrency,
}) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            className="sidebar"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Main navigation"
          >
            <div className="sidebar-top">
              <button
                type="button"
                className="sidebar-close"
                onClick={onClose}
                aria-label="Close navigation menu"
              >
                <X size={20} strokeWidth={1.4} />
              </button>
            </div>

            <nav className="sidebar-nav">
              <ul className="sidebar-primary-list">
                <motion.li custom={0} variants={itemVariants} initial="hidden" animate="visible">
                  <button
                    type="button"
                    className="sidebar-link sidebar-link-main"
                    onClick={() => onSelectView("home", 0)}
                  >
                    <span>AOZORA</span>
                    <span className="jp-accent sidebar-jp">青空</span>
                  </button>
                </motion.li>

                {RESTAURANT_ORDER.map((id, idx) => {
                  const rest = RESTAURANTS[id];
                  return (
                    <motion.li
                      key={rest.id}
                      custom={idx + 1}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <button
                        type="button"
                        className="sidebar-link"
                        onClick={() => onSelectView(rest.id, 0)}
                      >
                        <span className="rest-name">{rest.wordmark}</span>
                        <span className="rest-city">
                          {rest.city}, {rest.country.toUpperCase()}
                        </span>
                      </button>
                    </motion.li>
                  );
                })}
              </ul>

              <div className="sidebar-section">
                <p className="sidebar-section-title">{t.sidebar.finest}</p>
                <ul className="sidebar-sub-list">
                  {FINEST_ITEMS.map((item, idx) => (
                    <motion.li
                      key={item.id}
                      custom={idx + 4}
                      variants={itemVariants}
                      initial="hidden"
                      animate="visible"
                    >
                      <button
                        type="button"
                        className="sidebar-sub-link"
                        onClick={() => onOpenFinest(item)}
                      >
                        {item.label}
                      </button>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="sidebar-footer">
              <div className="sidebar-langs">
                <button
                  type="button"
                  className={`lang-btn ${lang === "en" ? "is-active" : ""}`}
                  onClick={() => onChangeLang("en")}
                >
                  EN
                </button>
                <span className="lang-sep">|</span>
                <button
                  type="button"
                  className={`lang-btn ${lang === "jp" ? "is-active" : ""}`}
                  onClick={() => onChangeLang("jp")}
                >
                  JP
                </button>
              </div>

              <div className="sidebar-currency-row" aria-label="Currency selector">
                {["USD", "IDR", "JPY"].map((code, i) => (
                  <span key={code} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                    {i > 0 && <span className="lang-sep">/</span>}
                    <button
                      type="button"
                      className={`sidebar-currency-btn ${currency === code ? "is-active" : ""}`}
                      onClick={() => onChangeCurrency(code)}
                    >
                      {code}
                    </button>
                  </span>
                ))}
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
