import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { formatPrice, GIFT_TIERS_USD, RESTAURANT_ORDER, RESTAURANTS } from "../data/content";

export default function Modal({ modal, currency, t, onClose, onSelectRestaurantReserve }) {
  const [giftTierIdx, setGiftTierIdx] = useState(0);
  const [giftConfirmed, setGiftConfirmed] = useState(false);

  const activeTier = GIFT_TIERS_USD[giftTierIdx];
  const formattedGiftAmt = formatPrice(activeTier.amountUsd, currency);

  const handleClose = () => {
    setGiftConfirmed(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className="modal-dialog"
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              className="modal-close"
              onClick={handleClose}
              aria-label="Close modal"
            >
              <X size={20} strokeWidth={1.4} />
            </button>

            {modal.type === "reserve-picker" && (
              <div>
                <span className="modal-eyebrow jp-accent">
                  {t.restaurant.chooseLocationEyebrow}
                </span>
                <h3 className="modal-title">{t.restaurant.chooseLocationTitle}</h3>
                <p className="modal-text" style={{ marginBottom: 0 }}>
                  {t.restaurant.chooseLocationLead}
                </p>

                <div className="reserve-location-grid">
                  {RESTAURANT_ORDER.map((id) => {
                    const rest = RESTAURANTS[id];
                    return (
                      <button
                        key={rest.id}
                        type="button"
                        className="reserve-location-card"
                        onClick={() => {
                          handleClose();
                          onSelectRestaurantReserve(rest.id);
                        }}
                      >
                        <img
                          src={rest.heroImage}
                          alt={`${rest.name} — ${rest.cityDisplay}`}
                          className="reserve-location-img"
                        />
                        <span className="reserve-location-jp jp-accent" lang="ja">
                          {rest.kanjiLocation}
                        </span>
                        <span className="reserve-location-name">{rest.name}</span>
                        <span className="reserve-location-city">{rest.cityDisplay}</span>
                        <span className="reserve-location-cta">Reserve →</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {modal.type === "menu" && (
              <div>
                <span className="modal-eyebrow jp-accent">{modal.data.eyebrow}</span>
                <h3 className="modal-title">{modal.data.title}</h3>
                <img src={modal.data.image} alt={modal.data.title} className="modal-hero-img" />
                <p className="modal-text">{modal.data.detail}</p>
                <ul className="modal-course-list">
                  {modal.data.courses.map(([name, desc]) => (
                    <li key={name}>
                      <strong>{name}</strong>
                      <span style={{ color: "#6d6760" }}>{desc}</span>
                    </li>
                  ))}
                </ul>
                <span className="modal-price-tag">
                  {formatPrice(modal.data.priceUsd, currency)} / guest
                </span>
              </div>
            )}

            {modal.type === "finest" && (
              <div>
                <span className="modal-eyebrow jp-accent">{modal.data.eyebrow}</span>
                <h3 className="modal-title">{modal.data.title}</h3>
                <img src={modal.data.image} alt={modal.data.title} className="modal-hero-img" />
                <p className="modal-text">{modal.data.text}</p>
              </div>
            )}

            {modal.type === "video" && (
              <div>
                <span className="modal-eyebrow jp-accent">{modal.eyebrow || "おまかせ · FILM"}</span>
                <h3 className="modal-title">{modal.title || "The Omakase Ritual"}</h3>
                {modal.videoSrc ? (
                  <video
                    src={modal.videoSrc}
                    poster="/images/video-omakase-counter.jpg"
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="modal-hero-img"
                    style={{ background: "#141210" }}
                  />
                ) : (
                  <img
                    src="/images/video-omakase-counter.jpg"
                    alt="Aozora Counter Film Preview"
                    className="modal-hero-img"
                  />
                )}
                <p className="modal-text">
                  {modal.caption ||
                    "An atmospheric glimpse into our hinoki wood counter, Kishu binchotan fire preparation, and seasonal course plating."}
                </p>
              </div>
            )}

            {modal.type === "gift" && (
              <div>
                <span className="modal-eyebrow jp-accent">贈り物 · GIFT CARD</span>
                <h3 className="modal-title">Give an Evening at Aozora</h3>
                <p className="modal-text">
                  Present an unforgettable omakase or A5 Matsusaka Beef tasting experience. Valid
                  across Marie Aozora (Jakarta), Carlota Aozora (Surabaya), and Pilar Aozora
                  (Tokyo).
                </p>
                <div className="gift-grid">
                  {GIFT_TIERS_USD.map((tier, idx) => (
                    <button
                      key={tier.amountUsd}
                      type="button"
                      className={`gift-tier ${giftTierIdx === idx ? "is-selected" : ""}`}
                      onClick={() => {
                        setGiftTierIdx(idx);
                        setGiftConfirmed(false);
                      }}
                    >
                      <span className="gift-amount">{formatPrice(tier.amountUsd, currency)}</span>
                      <span className="gift-label">{tier.label}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="reserve-submit-btn"
                  onClick={() => setGiftConfirmed(true)}
                >
                  Continue with {formattedGiftAmt} Gift Card
                </button>
                {giftConfirmed && (
                  <p
                    className="reservation-feedback"
                    style={{ textAlign: "center", marginTop: "12px" }}
                  >
                    Thank you — your {formattedGiftAmt} Aozora gift voucher preview is ready.
                  </p>
                )}
              </div>
            )}

            {modal.type === "legal" && (
              <div>
                <span className="modal-eyebrow">{modal.data.eyebrow}</span>
                <h3 className="modal-title">{modal.data.title}</h3>
                <p className="modal-text">{modal.data.text}</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
