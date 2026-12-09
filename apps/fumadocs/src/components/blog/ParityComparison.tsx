import { useState, type CSSProperties } from 'react';
import steelImg from '@/assets/steel.png';
import vanillaImg from '@/assets/vanilla.png';
import '@/styles/blog.css';

export default function ParityComparison() {
  const [position, setPosition] = useState(50);

  return (
    <figure className="parity-comparison">
      <div
        className="parity-comparison__frame"
        style={{ '--comparison-position': `${position}%` } as CSSProperties}
      >
        <img
          src={vanillaImg}
          alt=""
          className="parity-comparison__image"
          loading="lazy"
        />

        <div className="parity-comparison__steel" aria-hidden="true">
          <img
            src={steelImg}
            alt=""
            className="parity-comparison__image"
            loading="lazy"
          />
        </div>

        <span className="parity-comparison__label parity-comparison__label--steel">
          Steel
        </span>
        <span className="parity-comparison__label parity-comparison__label--vanilla">
          Vanilla
        </span>

        <input
          className="parity-comparison__range"
          type="range"
          min={0}
          max={100}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          aria-label="Reveal Steel terrain over vanilla terrain"
          aria-valuetext={`${position}% Steel visible`}
        />

        <div className="parity-comparison__divider" aria-hidden="true">
          <span className="parity-comparison__handle">
            <span>‹</span>
            <span>›</span>
          </span>
        </div>
      </div>

      <figcaption className="parity-comparison__caption">
        <strong>Steel and vanilla at the same seed and coordinates.</strong> Drag the
        handle to compare the generated worlds. Cross-chunk features such as trees can
        differ in this live comparison because their final placement depends on
        neighboring chunk-generation order; the parity tests use a fixed order so
        their results are reproducible.
      </figcaption>
    </figure>
  );
}
