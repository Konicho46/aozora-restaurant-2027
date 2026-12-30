import { useRef, useState } from "react";
import { Play } from "lucide-react";

export default function InlineVideoPlayer({ src, poster, label }) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setIsPlaying(true);
    requestAnimationFrame(() => {
      if (videoRef.current) {
        videoRef.current.play().catch(() => {});
      }
    });
  };

  return (
    <div className="video-card" aria-label={label}>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls={isPlaying}
        playsInline
        preload="metadata"
        className="video-thumb"
        onEnded={() => setIsPlaying(false)}
      />

      {!isPlaying && (
        <button
          type="button"
          className="video-play-overlay"
          onClick={handlePlay}
          aria-label={`Play ${label}`}
        >
          <span className="video-overlay" />
          <span className="play-btn" aria-hidden="true">
            <Play size={26} fill="currentColor" strokeWidth={1} />
          </span>
        </button>
      )}
    </div>
  );
}
