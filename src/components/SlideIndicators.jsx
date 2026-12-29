export default function SlideIndicators({ slides, currentSlide, theme, onSelect }) {
  return (
    <nav className={`slide-indicators theme-${theme}`} aria-label="Section progress">
      {slides.map((slide, idx) => (
        <button
          key={slide.id}
          type="button"
          className={`indicator-dot ${idx === currentSlide ? "is-active" : ""}`}
          onClick={() => onSelect(idx)}
          aria-label={`Go to ${slide.label}`}
        >
          <span className="indicator-label">{slide.label}</span>
        </button>
      ))}
    </nav>
  );
}
