interface HeritagePlateSvgProps {
  className?: string;
  compact?: boolean;
}

/**
 * Custom architectural geometric plate inspired by classic Syrian stone rosettes
 * and mashrabiya geometry. Used for the Living Heritage hall and refined archival frames.
 */
export function HeritagePlateSvg({ className = '', compact = false }: HeritagePlateSvgProps) {
  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#1b1a18] flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-75"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(197,164,109,0.22) 0%, rgba(37,37,37,0.4) 48%, rgba(21,21,21,0.96) 100%)',
        }}
      />
      <svg
        viewBox="0 0 800 560"
        className={`relative z-10 w-full h-full ${compact ? 'scale-110' : ''}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g stroke="#C5A46D" strokeOpacity="0.28" strokeWidth="1">
          <rect x="48" y="40" width="704" height="480" />
          <rect x="64" y="56" width="672" height="448" strokeOpacity="0.16" />
          <line x1="400" y1="40" x2="400" y2="520" strokeOpacity="0.12" />
          <line x1="48" y1="280" x2="752" y2="280" strokeOpacity="0.12" />
        </g>

        {/* Central Damascus-inspired 8-fold star rosette */}
        <g transform="translate(400 280)">
          <circle r="172" stroke="#C5A46D" strokeOpacity="0.24" strokeWidth="1" />
          <circle r="154" stroke="#D8C8A8" strokeOpacity="0.18" strokeWidth="1" />
          <circle r="108" stroke="#C5A46D" strokeOpacity="0.34" strokeWidth="1.2" />

          <rect
            x="-102"
            y="-102"
            width="204"
            height="204"
            stroke="#C5A46D"
            strokeOpacity="0.58"
            strokeWidth="1.4"
          />
          <rect
            x="-102"
            y="-102"
            width="204"
            height="204"
            transform="rotate(45)"
            stroke="#D8C8A8"
            strokeOpacity="0.58"
            strokeWidth="1.4"
          />

          <rect
            x="-72"
            y="-72"
            width="144"
            height="144"
            stroke="#C5A46D"
            strokeOpacity="0.35"
            strokeWidth="1"
          />
          <rect
            x="-72"
            y="-72"
            width="144"
            height="144"
            transform="rotate(45)"
            stroke="#C5A46D"
            strokeOpacity="0.35"
            strokeWidth="1"
          />

          <polygon
            points="0,-54 14,-18 54,0 14,18 0,54 -14,18 -54,0 -14,-18"
            stroke="#F5F1E8"
            strokeOpacity="0.62"
            strokeWidth="1.3"
            fill="#C5A46D"
            fillOpacity="0.1"
          />
          <circle r="16" stroke="#C5A46D" strokeOpacity="0.7" strokeWidth="1.2" />
          <circle r="4" fill="#C5A46D" fillOpacity="0.8" />

          {/* Radiating architectural axis ticks */}
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <line
              key={angle}
              x1="0"
              y1="-154"
              x2="0"
              y2="-172"
              stroke="#C5A46D"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              transform={`rotate(${angle})`}
            />
          ))}
        </g>

        {/* Subtle corner arch motifs */}
        <g stroke="#C5A46D" strokeOpacity="0.32" strokeWidth="1">
          <path d="M 48 118 Q 110 118 110 40" />
          <path d="M 752 118 Q 690 118 690 40" />
          <path d="M 48 442 Q 110 442 110 520" />
          <path d="M 752 442 Q 690 442 690 520" />
        </g>
      </svg>
    </div>
  );
}
