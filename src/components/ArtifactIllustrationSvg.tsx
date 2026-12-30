import type { ArtifactIllustrationType } from '../types/museum';

interface ArtifactIllustrationSvgProps {
  type: ArtifactIllustrationType;
  label: string;
}

/**
 * Local conceptual vector plates inspired by Ebla artifact typologies.
 * Intentionally stylized schematic drawings — clearly labeled in the UI
 * as conceptual illustrations rather than archival photographs.
 */
export function ArtifactIllustrationSvg({ type, label }: ArtifactIllustrationSvgProps) {
  return (
    <div
      className="relative w-full h-full bg-[#191815] flex items-center justify-center overflow-hidden"
      role="img"
      aria-label={label}
    >
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 34%, rgba(197,164,109,0.2) 0%, rgba(25,24,21,0.2) 55%, rgba(18,18,17,0.96) 100%)',
        }}
      />

      <svg
        viewBox="0 0 400 300"
        className="relative z-10 w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle museum drafting frame */}
        <rect x="20" y="18" width="360" height="264" stroke="#C5A46D" strokeOpacity="0.18" strokeWidth="1" />

        {type === 'ebla-treaty' && (
          <g transform="translate(115 44)">
            <rect
              x="0"
              y="0"
              width="170"
              height="212"
              rx="18"
              fill="#2b261f"
              stroke="#C5A46D"
              strokeOpacity="0.65"
              strokeWidth="1.5"
            />
            <rect
              x="12"
              y="12"
              width="146"
              height="188"
              rx="10"
              stroke="#D8C8A8"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            {/* Schematic cuneiform registers */}
            <line x1="85" y1="22" x2="85" y2="190" stroke="#C5A46D" strokeOpacity="0.35" strokeWidth="1" />
            {[38, 56, 74, 92, 110, 128, 146, 164, 182].map((y) => (
              <g key={y}>
                <line x1="22" y1={y} x2="148" y2={y} stroke="#C5A46D" strokeOpacity="0.22" strokeWidth="0.9" />
                <polygon points={`28,${y - 8} 38,${y - 5} 28,${y - 2}`} fill="#D8C8A8" fillOpacity="0.55" />
                <polygon points={`46,${y - 7} 56,${y - 7} 51,${y - 2}`} fill="#D8C8A8" fillOpacity="0.45" />
                <line x1="63" y1={y - 6} x2="77" y2={y - 6} stroke="#C5A46D" strokeOpacity="0.55" strokeWidth="1.3" />
                <polygon points={`94,${y - 8} 105,${y - 5} 94,${y - 2}`} fill="#D8C8A8" fillOpacity="0.55" />
                <line x1="112" y1={y - 6} x2="138" y2={y - 6} stroke="#C5A46D" strokeOpacity="0.42" strokeWidth="1.3" />
              </g>
            ))}
          </g>
        )}

        {type === 'ebla-lexical' && (
          <g transform="translate(88 48)">
            <rect
              x="0"
              y="0"
              width="224"
              height="204"
              rx="14"
              fill="#28231c"
              stroke="#C5A46D"
              strokeOpacity="0.62"
              strokeWidth="1.5"
            />
            {/* Three-column bilingual lexical grid */}
            <line x1="74" y1="18" x2="74" y2="186" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.2" />
            <line x1="148" y1="18" x2="148" y2="186" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.2" />
            {[36, 56, 76, 96, 116, 136, 156, 176].map((y, idx) => (
              <g key={y}>
                <line x1="16" y1={y} x2="208" y2={y} stroke="#C5A46D" strokeOpacity="0.2" strokeWidth="0.9" />
                <line x1="24" y1={y - 9} x2="62" y2={y - 9} stroke="#F5F1E8" strokeOpacity="0.58" strokeWidth="1.6" />
                <line x1="86" y1={y - 9} x2="134" y2={y - 9} stroke="#C5A46D" strokeOpacity="0.72" strokeWidth="1.6" />
                <line
                  x1="160"
                  y1={y - 9}
                  x2={idx % 2 === 0 ? '194' : '184'}
                  y2={y - 9}
                  stroke="#D8C8A8"
                  strokeOpacity="0.52"
                  strokeWidth="1.4"
                />
              </g>
            ))}
          </g>
        )}

        {type === 'ebla-ibbit-lim' && (
          <g transform="translate(132 34)">
            {/* Stylized basalt votive torso silhouette */}
            <path
              d="M 42 54 C 42 28 94 28 94 54 L 98 76 C 116 84 128 100 128 128 L 122 224 L 14 224 L 8 128 C 8 100 20 84 38 76 Z"
              fill="#22211f"
              stroke="#C5A46D"
              strokeOpacity="0.68"
              strokeWidth="1.5"
            />
            <ellipse cx="68" cy="48" rx="19" ry="22" stroke="#D8C8A8" strokeOpacity="0.4" strokeWidth="1.1" />
            {/* Chest inscription band */}
            <rect
              x="28"
              y="128"
              width="80"
              height="68"
              fill="#1a1917"
              stroke="#C5A46D"
              strokeOpacity="0.55"
              strokeWidth="1.2"
            />
            {[140, 152, 164, 176, 188].map((y) => (
              <line key={y} x1="36" y1={y} x2="100" y2={y} stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.1" />
            ))}
            <line x1="14" y1="224" x2="122" y2="224" stroke="#F5F1E8" strokeOpacity="0.45" strokeWidth="2" />
          </g>
        )}

        {type === 'ebla-egyptian-vessel' && (
          <g transform="translate(96 42)">
            {/* Stylized stone vessel lid & oval cartouche */}
            <ellipse
              cx="104"
              cy="108"
              rx="88"
              ry="74"
              fill="#2d2922"
              stroke="#D8C8A8"
              strokeOpacity="0.6"
              strokeWidth="1.5"
            />
            <ellipse
              cx="104"
              cy="108"
              rx="66"
              ry="52"
              stroke="#C5A46D"
              strokeOpacity="0.35"
              strokeWidth="1"
            />
            {/* Royal cartouche outline (schematic) */}
            <rect
              x="82"
              y="62"
              width="44"
              height="90"
              rx="22"
              stroke="#C5A46D"
              strokeOpacity="0.82"
              strokeWidth="1.8"
              fill="#1c1a16"
            />
            <line x1="76" y1="158" x2="132" y2="158" stroke="#C5A46D" strokeOpacity="0.8" strokeWidth="2.2" />
            <circle cx="104" cy="88" r="7" stroke="#F5F1E8" strokeOpacity="0.6" strokeWidth="1.2" />
            <line x1="94" y1="108" x2="114" y2="108" stroke="#D8C8A8" strokeOpacity="0.55" strokeWidth="1.4" />
            <rect x="96" y="120" width="16" height="18" stroke="#C5A46D" strokeOpacity="0.55" strokeWidth="1.1" />
          </g>
        )}

        {type === 'ebla-inlay' && (
          <g transform="translate(68 58)">
            {/* Decorative royal inlaid panel motif */}
            <rect
              x="0"
              y="0"
              width="264"
              height="184"
              fill="#23201b"
              stroke="#C5A46D"
              strokeOpacity="0.62"
              strokeWidth="1.5"
            />
            <rect x="14" y="14" width="236" height="156" stroke="#D8C8A8" strokeOpacity="0.3" strokeWidth="1" />
            <line x1="88" y1="14" x2="88" y2="170" stroke="#C5A46D" strokeOpacity="0.3" strokeWidth="1" />
            <line x1="176" y1="14" x2="176" y2="170" stroke="#C5A46D" strokeOpacity="0.3" strokeWidth="1" />
            {[51, 132, 213].map((cx, i) => (
              <g key={cx} transform={`translate(${cx} 92)`}>
                <polygon
                  points="0,-42 28,0 0,42 -28,0"
                  fill={i === 1 ? '#C5A46D' : '#D8C8A8'}
                  fillOpacity={i === 1 ? '0.2' : '0.12'}
                  stroke="#C5A46D"
                  strokeOpacity="0.7"
                  strokeWidth="1.3"
                />
                <polygon
                  points="0,-18 12,0 0,18 -12,0"
                  fill="none"
                  stroke="#F5F1E8"
                  strokeOpacity="0.55"
                  strokeWidth="1"
                />
              </g>
            ))}
          </g>
        )}

        {/* --- Ugarit Conceptual Vector Plates --- */}

        {type === 'ugarit-abecedary' && (
          <g transform="translate(72 78)">
            {/* Elongated clay abecedary tablet motif (RS 12.063 — 3 horizontal registers) */}
            <rect
              x="0"
              y="0"
              width="256"
              height="144"
              rx="14"
              fill="#2c251d"
              stroke="#C5A46D"
              strokeOpacity="0.72"
              strokeWidth="1.6"
            />
            <rect x="12" y="12" width="232" height="120" rx="8" stroke="#D8C8A8" strokeOpacity="0.22" strokeWidth="1" />
            <line x1="18" y1="52" x2="238" y2="52" stroke="#C5A46D" strokeOpacity="0.4" strokeWidth="1" />
            <line x1="18" y1="92" x2="238" y2="92" stroke="#C5A46D" strokeOpacity="0.4" strokeWidth="1" />
            {/* 10 schematic alphabetic wedges per register (left-to-right) */}
            {[36, 76, 116].map((y, rIdx) => (
              <g key={y}>
                {Array.from({ length: 10 }).map((_, cIdx) => {
                  const x = 26 + cIdx * 21;
                  return (
                    <g key={cIdx}>
                      <polygon
                        points={`${x},${y - 10} ${x + 8},${y - 6} ${x},${y - 2}`}
                        fill={rIdx === 2 && cIdx >= 7 ? '#C5A46D' : '#F5F1E8'}
                        fillOpacity={rIdx === 2 && cIdx >= 7 ? '0.88' : '0.62'}
                      />
                      <line
                        x1={x + 10}
                        y1={y - 10}
                        x2={x + 10}
                        y2={y - 1}
                        stroke="#C5A46D"
                        strokeOpacity="0.55"
                        strokeWidth="1.1"
                      />
                    </g>
                  );
                })}
              </g>
            ))}
          </g>
        )}

        {type === 'ugarit-baal-cycle' && (
          <g transform="translate(106 38)">
            {/* Multi-column poetic cuneiform tablet motif (KTU 1.5) */}
            <rect
              x="0"
              y="0"
              width="188"
              height="224"
              rx="14"
              fill="#27221b"
              stroke="#C5A46D"
              strokeOpacity="0.68"
              strokeWidth="1.5"
            />
            <line x1="63" y1="16" x2="63" y2="208" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.1" />
            <line x1="125" y1="16" x2="125" y2="208" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.1" />
            {[34, 52, 70, 88, 106, 124, 142, 160, 178, 196].map((y, i) => (
              <g key={y}>
                <line x1="16" y1={y} x2="54" y2={y} stroke="#D8C8A8" strokeOpacity={i % 2 === 0 ? '0.52' : '0.36'} strokeWidth="1.5" />
                <line x1="72" y1={y} x2="116" y2={y} stroke="#C5A46D" strokeOpacity={i % 3 === 0 ? '0.72' : '0.42'} strokeWidth="1.5" />
                <line x1="134" y1={y} x2="172" y2={y} stroke="#F5F1E8" strokeOpacity={i % 2 === 0 ? '0.48' : '0.32'} strokeWidth="1.5" />
              </g>
            ))}
            {/* Horizontal colophon divider motif */}
            <line x1="12" y1="186" x2="176" y2="186" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="4 3" />
          </g>
        )}

        {type === 'ugarit-baal-stele' && (
          <g transform="translate(132 30)">
            {/* Limestone stele silhouette inspired by storm deity stele typology */}
            <path
              d="M 14 238 L 10 80 C 10 34 40 8 68 8 C 96 8 126 34 126 80 L 122 238 Z"
              fill="#292621"
              stroke="#C5A46D"
              strokeOpacity="0.7"
              strokeWidth="1.6"
            />
            <path
              d="M 24 226 L 20 82 C 20 44 44 20 68 20 C 92 20 116 44 116 82 L 112 226 Z"
              stroke="#D8C8A8"
              strokeOpacity="0.2"
              strokeWidth="1"
            />
            {/* Schematic horned helm & raised weapon outline */}
            <path d="M 68 48 L 80 86 L 56 86 Z" stroke="#F5F1E8" strokeOpacity="0.68" strokeWidth="1.4" />
            <circle cx="68" cy="96" r="10" stroke="#C5A46D" strokeOpacity="0.75" strokeWidth="1.4" />
            {/* Vertical thunderbolt-spear motif */}
            <line x1="94" y1="62" x2="94" y2="210" stroke="#C5A46D" strokeOpacity="0.82" strokeWidth="1.8" />
            <path d="M 94 62 L 104 42 L 88 46" stroke="#F5F1E8" strokeOpacity="0.75" strokeWidth="1.3" fill="none" />
            {/* Schematic wavy mountain/sea registers at base */}
            <path d="M 28 208 Q 48 198 68 208 T 108 208" stroke="#D8C8A8" strokeOpacity="0.45" strokeWidth="1.3" fill="none" />
            <path d="M 28 218 Q 48 208 68 218 T 108 218" stroke="#C5A46D" strokeOpacity="0.38" strokeWidth="1.1" fill="none" />
            {/* Striding figure line */}
            <path d="M 68 106 L 68 158 L 48 198 M 68 158 L 84 198 M 68 118 L 40 94 M 68 118 L 94 128" stroke="#D8C8A8" strokeOpacity="0.6" strokeWidth="1.6" strokeLinecap="round" />
          </g>
        )}

        {type === 'ugarit-gold-bowl' && (
          <g transform="translate(200 150)">
            {/* Concentric repoussé gold patera motif (AO 17208) */}
            <circle cx="0" cy="0" r="104" fill="#2c2415" stroke="#C5A46D" strokeOpacity="0.88" strokeWidth="2.2" />
            <circle cx="0" cy="0" r="88" stroke="#C5A46D" strokeOpacity="0.48" strokeWidth="1.2" strokeDasharray="6 4" />
            <circle cx="0" cy="0" r="64" stroke="#D8C8A8" strokeOpacity="0.58" strokeWidth="1.3" />
            <circle cx="0" cy="0" r="42" stroke="#C5A46D" strokeOpacity="0.5" strokeWidth="1.1" />
            <circle cx="0" cy="0" r="16" fill="#C5A46D" fillOpacity="0.22" stroke="#F5F1E8" strokeOpacity="0.65" strokeWidth="1.3" />
            {/* Radial rosette & outer hunting band cadence */}
            {Array.from({ length: 12 }).map((_, idx) => {
              const angle = (idx * Math.PI) / 6;
              const x1 = Math.cos(angle) * 20;
              const y1 = Math.sin(angle) * 20;
              const x2 = Math.cos(angle) * 38;
              const y2 = Math.sin(angle) * 38;
              const ox = Math.cos(angle) * 76;
              const oy = Math.sin(angle) * 76;
              return (
                <g key={idx}>
                  <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.4" />
                  <circle cx={ox} cy={oy} r={idx % 3 === 0 ? 4.2 : 2.6} fill={idx % 3 === 0 ? '#C5A46D' : '#D8C8A8'} fillOpacity="0.65" />
                </g>
              );
            })}
          </g>
        )}

        {type === 'ugarit-ivory-pyxis' && (
          <g transform="translate(200 150)">
            {/* Carved ivory circular pyxis lid motif (AO 11601) */}
            <circle cx="0" cy="0" r="98" fill="#2b2822" stroke="#D8C8A8" strokeOpacity="0.72" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="82" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.1" />
            {/* Symmetrical heraldic tree & flanking goats motif (schematic) */}
            <line x1="0" y1="-54" x2="0" y2="56" stroke="#F5F1E8" strokeOpacity="0.7" strokeWidth="1.8" />
            <path d="M -18 -26 Q 0 -46 18 -26" stroke="#C5A46D" strokeOpacity="0.78" strokeWidth="1.5" fill="none" />
            <path d="M -26 6 Q 0 -18 26 6" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="1.3" fill="none" />
            {/* Symmetrical flanking silhouettes */}
            <path d="M -56 44 C -48 16 -38 -6 -22 -14 C -28 8 -34 26 -34 44" stroke="#D8C8A8" strokeOpacity="0.62" strokeWidth="1.5" fill="none" />
            <path d="M 56 44 C 48 16 38 -6 22 -14 C 28 8 34 26 34 44" stroke="#D8C8A8" strokeOpacity="0.62" strokeWidth="1.5" fill="none" />
            <line x1="-58" y1="56" x2="58" y2="56" stroke="#C5A46D" strokeOpacity="0.55" strokeWidth="1.4" />
          </g>
        )}

        {type === 'ugarit-hurrian-hymn' && (
          <g transform="translate(88 46)">
            {/* Hurrian hymn tablet with upper lyric register & lower musical notation register */}
            <rect
              x="0"
              y="0"
              width="224"
              height="208"
              rx="16"
              fill="#29231b"
              stroke="#C5A46D"
              strokeOpacity="0.7"
              strokeWidth="1.6"
            />
            <line x1="16" y1="108" x2="208" y2="108" stroke="#C5A46D" strokeOpacity="0.78" strokeWidth="1.6" />
            {/* Upper Hurrian lyric wedge lines */}
            {[32, 50, 68, 86].map((y, idx) => (
              <line
                key={y}
                x1="24"
                y1={y}
                x2={idx % 2 === 0 ? '196' : '180'}
                y2={y}
                stroke="#F5F1E8"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
            ))}
            {/* Lower Akkadian tuning/interval lines & schematic string motif */}
            {[132, 152, 172].map((y) => (
              <g key={y}>
                <line x1="24" y1={y} x2="200" y2={y} stroke="#C5A46D" strokeOpacity="0.34" strokeWidth="1" />
                {[42, 78, 114, 150, 184].map((x, j) => (
                  <circle
                    key={x}
                    cx={x}
                    cy={y - (j % 2 === 0 ? 4 : -2)}
                    r="2.6"
                    fill="#C5A46D"
                    fillOpacity="0.78"
                  />
                ))}
              </g>
            ))}
            {/* Subtle lyre-interval arc */}
            <path d="M 38 188 Q 112 168 186 188" stroke="#D8C8A8" strokeOpacity="0.45" strokeWidth="1.1" fill="none" />
          </g>
        )}

        {/* --- Mari Conceptual Vector Plates --- */}

        {type === 'mari-ebih-il' && (
          <g transform="translate(132 34)">
            {/* Seated alabaster votive statue silhouette (AO 17551) */}
            <ellipse cx="68" cy="48" rx="22" ry="25" fill="#2c2924" stroke="#D8C8A8" strokeOpacity="0.72" strokeWidth="1.5" />
            {/* Inlaid lapis eye accent motif */}
            <circle cx="59" cy="44" r="3.2" fill="#4E6E8A" stroke="#F5F1E8" strokeWidth="0.9" />
            <circle cx="77" cy="44" r="3.2" fill="#4E6E8A" stroke="#F5F1E8" strokeWidth="0.9" />
            {/* Styled beard & clasped hands */}
            <path d="M 52 60 Q 68 88 84 60" fill="#211f1b" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.3" />
            <path d="M 34 86 C 34 74 102 74 102 86 L 108 148 L 28 148 Z" fill="#2a2621" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="1.4" />
            <ellipse cx="68" cy="116" rx="18" ry="9" stroke="#F5F1E8" strokeOpacity="0.62" strokeWidth="1.3" fill="#1e1c18" />
            {/* Kaunakes tufted fleece skirt schematic */}
            <rect x="26" y="148" width="84" height="72" rx="4" fill="#27221b" stroke="#D8C8A8" strokeOpacity="0.58" strokeWidth="1.4" />
            {[164, 180, 196, 212].map((y) => (
              <path
                key={y}
                d={`M 30 ${y} Q 42 ${y - 6} 54 ${y} T 78 ${y} T 106 ${y}`}
                stroke="#C5A46D"
                strokeOpacity="0.5"
                strokeWidth="1.1"
                fill="none"
              />
            ))}
            <line x1="18" y1="224" x2="118" y2="224" stroke="#C5A46D" strokeOpacity="0.7" strokeWidth="2" />
          </g>
        )}

        {type === 'mari-ishqi-mari' && (
          <g transform="translate(138 34)">
            {/* Standing royal votive statue silhouette (Ishqi-Mari, M 10406) */}
            <circle cx="62" cy="42" r="19" fill="#2a2722" stroke="#D8C8A8" strokeOpacity="0.68" strokeWidth="1.4" />
            <path d="M 46 54 Q 62 78 78 54" fill="#1e1c19" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="1.2" />
            <path d="M 28 84 C 28 70 96 70 96 84 L 102 152 L 22 152 Z" fill="#24221e" stroke="#C5A46D" strokeOpacity="0.62" strokeWidth="1.4" />
            {/* Cuneiform inscription band on shoulder/chest */}
            <rect x="34" y="92" width="56" height="30" fill="#181614" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="1" />
            {[100, 108, 116].map((y) => (
              <line key={y} x1="40" y1={y} x2="84" y2={y} stroke="#F5F1E8" strokeOpacity="0.55" strokeWidth="1" />
            ))}
            <rect x="24" y="152" width="76" height="68" fill="#29241e" stroke="#D8C8A8" strokeOpacity="0.55" strokeWidth="1.3" />
            {[168, 184, 200].map((y) => (
              <line key={y} x1="28" y1={y} x2="96" y2={y} stroke="#C5A46D" strokeOpacity="0.4" strokeWidth="1" />
            ))}
            <line x1="16" y1="224" x2="108" y2="224" stroke="#F5F1E8" strokeOpacity="0.5" strokeWidth="2" />
          </g>
        )}

        {type === 'mari-investiture' && (
          <g transform="translate(64 56)">
            {/* Horizontal wall painting panel schematic (AO 19826) */}
            <rect x="0" y="0" width="272" height="188" fill="#241f19" stroke="#C5A46D" strokeOpacity="0.72" strokeWidth="1.6" />
            <rect x="10" y="10" width="252" height="168" stroke="#D8C8A8" strokeOpacity="0.34" strokeWidth="1" />
            {/* Flanking stylized palm trees */}
            <line x1="36" y1="162" x2="36" y2="48" stroke="#C5A46D" strokeOpacity="0.72" strokeWidth="2" />
            <path d="M 36 48 Q 18 32 14 54 M 36 48 Q 54 32 58 54 M 36 48 Q 36 22 48 34" stroke="#7E8D6A" strokeOpacity="0.75" strokeWidth="1.6" fill="none" />
            <line x1="236" y1="162" x2="236" y2="48" stroke="#C5A46D" strokeOpacity="0.72" strokeWidth="2" />
            <path d="M 236 48 Q 218 32 214 54 M 236 48 Q 254 32 258 54 M 236 48 Q 236 22 224 34" stroke="#7E8D6A" strokeOpacity="0.75" strokeWidth="1.6" fill="none" />
            {/* Central double register frame */}
            <rect x="74" y="28" width="124" height="132" fill="#2c241d" stroke="#C5A46D" strokeOpacity="0.62" strokeWidth="1.3" />
            <line x1="74" y1="96" x2="198" y2="96" stroke="#D8C8A8" strokeOpacity="0.5" strokeWidth="1.2" />
            {/* Schematic rod-and-ring investiture motif in upper register */}
            <circle cx="136" cy="58" r="9" stroke="#F5F1E8" strokeOpacity="0.75" strokeWidth="1.4" fill="none" />
            <line x1="120" y1="70" x2="152" y2="70" stroke="#C5A46D" strokeOpacity="0.8" strokeWidth="1.6" />
            <path d="M 102 88 L 102 52 M 170 88 L 170 52" stroke="#D8C8A8" strokeOpacity="0.62" strokeWidth="2" strokeLinecap="round" />
            {/* Lower flowing-water register curves */}
            <path d="M 88 130 Q 112 114 136 130 T 184 130" stroke="#6C8C9E" strokeOpacity="0.78" strokeWidth="1.5" fill="none" />
            <path d="M 88 144 Q 112 128 136 144 T 184 144" stroke="#9FC0D1" strokeOpacity="0.6" strokeWidth="1.2" fill="none" />
          </g>
        )}

        {type === 'mari-flowing-vase' && (
          <g transform="translate(132 32)">
            {/* Goddess with flowing vase silhouette (Aleppo Museum 1659) */}
            <path d="M 48 34 L 68 18 L 88 34 L 84 62 L 52 62 Z" fill="#2c2924" stroke="#C5A46D" strokeOpacity="0.7" strokeWidth="1.4" />
            <path d="M 32 76 C 32 64 104 64 104 76 L 108 132 L 28 132 Z" fill="#27231e" stroke="#D8C8A8" strokeOpacity="0.58" strokeWidth="1.4" />
            {/* Central flowing vase */}
            <ellipse cx="68" cy="112" rx="16" ry="18" fill="#1e2428" stroke="#C5A46D" strokeOpacity="0.82" strokeWidth="1.5" />
            {/* Cascading water streams down flounced skirt */}
            <rect x="24" y="132" width="88" height="88" rx="4" fill="#24221f" stroke="#D8C8A8" strokeOpacity="0.55" strokeWidth="1.4" />
            <path d="M 60 128 Q 46 164 42 216" stroke="#6C8C9E" strokeOpacity="0.85" strokeWidth="2.1" fill="none" />
            <path d="M 76 128 Q 90 164 94 216" stroke="#6C8C9E" strokeOpacity="0.85" strokeWidth="2.1" fill="none" />
            <path d="M 68 128 Q 68 172 68 216" stroke="#9FC0D1" strokeOpacity="0.7" strokeWidth="1.5" fill="none" />
            <line x1="16" y1="224" x2="120" y2="224" stroke="#C5A46D" strokeOpacity="0.68" strokeWidth="2" />
          </g>
        )}

        {type === 'mari-ur-nanshe' && (
          <g transform="translate(132 52)">
            {/* Seated singer Ur-Nanshe on round cushion (Damascus S 2071) */}
            <circle cx="68" cy="40" r="19" fill="#2c2924" stroke="#D8C8A8" strokeOpacity="0.72" strokeWidth="1.5" />
            <circle cx="60" cy="36" r="2.8" fill="#4E6E8A" stroke="#F5F1E8" strokeWidth="0.8" />
            <circle cx="76" cy="36" r="2.8" fill="#4E6E8A" stroke="#F5F1E8" strokeWidth="0.8" />
            <path d="M 38 74 C 38 62 98 62 98 74 L 106 142 L 30 142 Z" fill="#27231e" stroke="#C5A46D" strokeOpacity="0.64" strokeWidth="1.4" />
            <ellipse cx="68" cy="108" rx="14" ry="8" stroke="#F5F1E8" strokeOpacity="0.58" strokeWidth="1.2" fill="#1b1916" />
            {/* Round seat cushion motif */}
            <ellipse cx="68" cy="158" rx="52" ry="18" fill="#2d261e" stroke="#C5A46D" strokeOpacity="0.72" strokeWidth="1.6" />
            <ellipse cx="68" cy="158" rx="34" ry="10" stroke="#D8C8A8" strokeOpacity="0.3" strokeWidth="1" />
          </g>
        )}

        {type === 'mari-arm-archive' && (
          <g transform="translate(86 54)">
            {/* Layered clay tablets representing the ~20,000-tablet Royal Archives of Mari */}
            <rect x="28" y="8" width="176" height="148" rx="12" fill="#221e19" stroke="#C5A46D" strokeOpacity="0.4" strokeWidth="1.2" />
            <rect x="14" y="20" width="176" height="148" rx="12" fill="#27221b" stroke="#D8C8A8" strokeOpacity="0.48" strokeWidth="1.3" />
            <rect x="0" y="34" width="176" height="148" rx="12" fill="#2d261d" stroke="#C5A46D" strokeOpacity="0.75" strokeWidth="1.6" />
            {[56, 74, 92, 110, 128, 146, 164].map((y, idx) => (
              <g key={y}>
                <line x1="18" y1={y} x2={idx % 2 === 0 ? '156' : '142'} y2={y} stroke="#D8C8A8" strokeOpacity="0.52" strokeWidth="1.4" />
                <polygon points={`20,${y - 4} 26,${y - 2} 20,${y}`} fill="#C5A46D" fillOpacity="0.7" />
              </g>
            ))}
          </g>
        )}

        {type === 'palmyra-tax-tariff' && (
          <g transform="translate(46 72)">
            {/* 4-column horizontal stele layout (PAT 0259 · CIS II 3913) */}
            <rect x="0" y="0" width="308" height="156" rx="3" fill="#27231e" stroke="#C5A46D" strokeOpacity="0.78" strokeWidth="1.6" />
            {[77, 154, 231].map((x) => (
              <line key={x} x1={x} y1="0" x2={x} y2="156" stroke="#151515" strokeWidth="2.5" />
            ))}
            {[10, 87, 164, 241].map((colX, cIdx) => (
              <g key={colX}>
                <rect x={colX} y="12" width="56" height="132" fill="none" stroke="#D8C8A8" strokeOpacity="0.22" strokeWidth="0.9" />
                {[28, 42, 56, 70, 84, 98, 112, 126].map((lineY, lIdx) => (
                  <line
                    key={lineY}
                    x1={colX + 6}
                    y1={lineY}
                    x2={colX + (lIdx % 2 === 0 ? 50 : 42)}
                    y2={lineY}
                    stroke={cIdx < 2 ? '#D8C8A8' : '#C5A46D'}
                    strokeOpacity={0.55}
                    strokeWidth="1.2"
                  />
                ))}
              </g>
            ))}
          </g>
        )}

        {type === 'palmyra-ummayat-bust' && (
          <g transform="translate(122 36)">
            {/* Schematic funerary bust silhouette in architectural niche (AO 2196) */}
            <rect x="0" y="0" width="156" height="222" fill="#221e1a" stroke="#C5A46D" strokeOpacity="0.58" strokeWidth="1.4" />
            <path d="M 16 222 L 16 42 Q 78 14 140 42 L 140 222" fill="#1b1815" stroke="#D8C8A8" strokeOpacity="0.26" strokeWidth="1.1" />
            {/* Veiled head & headdress */}
            <path d="M 46 92 C 46 46 110 46 110 92 L 118 146 L 38 146 Z" fill="#2b2620" stroke="#C5A46D" strokeOpacity="0.72" strokeWidth="1.4" />
            <ellipse cx="78" cy="84" rx="22" ry="26" fill="#2f2923" stroke="#D8C8A8" strokeOpacity="0.7" strokeWidth="1.3" />
            {/* Diadem / turban band */}
            <path d="M 56 68 Q 78 58 100 68" stroke="#C5A46D" strokeOpacity="0.9" strokeWidth="2.2" fill="none" />
            {/* Drapery & jewelry hint */}
            <path d="M 28 214 L 38 134 L 118 134 L 128 214 Z" fill="#29241f" stroke="#D8C8A8" strokeOpacity="0.6" strokeWidth="1.3" />
            <path d="M 56 138 Q 78 164 100 138" stroke="#C5A46D" strokeOpacity="0.75" strokeWidth="1.5" fill="none" />
            {/* Side Aramaic inscription column hint */}
            <line x1="126" y1="62" x2="126" y2="112" stroke="#C5A46D" strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="3 3" />
            <line x1="132" y1="66" x2="132" y2="108" stroke="#D8C8A8" strokeOpacity="0.4" strokeWidth="1" strokeDasharray="2 3" />
          </g>
        )}

        {type === 'palmyra-triad-relief' && (
          <g transform="translate(64 56)">
            {/* Three frontal deities schematic (AO 19801: Aglibol, Baalshamin, Malakbel) */}
            <rect x="0" y="0" width="272" height="186" rx="3" fill="#24201b" stroke="#C5A46D" strokeOpacity="0.72" strokeWidth="1.6" />
            {[58, 136, 214].map((cx, idx) => (
              <g key={cx}>
                {/* Radiant halo / lunar crescent hint */}
                {idx === 0 && (
                  <path d={`M ${cx - 22} 36 Q ${cx} 68 ${cx + 22} 36`} stroke="#D8C8A8" strokeOpacity="0.7" strokeWidth="2" fill="none" />
                )}
                {idx === 1 && (
                  <circle cx={cx} cy="48" r="24" fill="none" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.4" strokeDasharray="4 3" />
                )}
                {idx === 2 && (
                  <circle cx={cx} cy="48" r="20" fill="none" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="2 4" />
                )}
                <circle cx={cx} cy="48" r="13" fill="#2e2923" stroke="#D8C8A8" strokeOpacity="0.72" strokeWidth="1.3" />
                <path d={`M ${cx - 20} 76 Q ${cx} 68 ${cx + 20} 76 L ${cx + 22} 156 L ${cx - 22} 156 Z`} fill="#2a251f" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="1.2" />
                <line x1={cx - 10} y1="156" x2={cx - 10} y2="174" stroke="#D8C8A8" strokeOpacity="0.55" strokeWidth="2.5" />
                <line x1={cx + 10} y1="156" x2={cx + 10} y2="174" stroke="#D8C8A8" strokeOpacity="0.55" strokeWidth="2.5" />
              </g>
            ))}
          </g>
        )}

        {type === 'palmyra-family-relief' && (
          <g transform="translate(66 56)">
            {/* Funerary banquet relief composition (Met 02.29.1) */}
            <rect x="0" y="0" width="268" height="186" rx="3" fill="#24201b" stroke="#C5A46D" strokeOpacity="0.68" strokeWidth="1.5" />
            {/* Kline couch */}
            <rect x="28" y="128" width="212" height="36" fill="#2c261f" stroke="#D8C8A8" strokeOpacity="0.58" strokeWidth="1.3" />
            <line x1="28" y1="164" x2="28" y2="178" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="2.5" />
            <line x1="240" y1="164" x2="240" y2="178" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="2.5" />
            {/* Reclining central figure */}
            <circle cx="176" cy="76" r="16" fill="#2f2a24" stroke="#D8C8A8" strokeOpacity="0.72" strokeWidth="1.3" />
            <path d="M 76 128 C 86 98 158 96 198 100 L 210 128 Z" fill="#2a251f" stroke="#C5A46D" strokeOpacity="0.66" strokeWidth="1.3" />
            {/* Three smaller accompanying family figures */}
            {[58, 96, 134].map((x) => (
              <g key={x}>
                <circle cx={x} cy="62" r="10" fill="#2d2822" stroke="#D8C8A8" strokeOpacity="0.62" strokeWidth="1.1" />
                <rect x={x - 10} y="74" width="20" height="32" rx="3" fill="#25211c" stroke="#C5A46D" strokeOpacity="0.48" strokeWidth="1.1" />
              </g>
            ))}
          </g>
        )}

        {type === 'palmyra-bel-relief' && (
          <g transform="translate(74 58)">
            {/* Processional offering scene schematic (B 472, Temple of Bel) */}
            <rect x="0" y="0" width="252" height="182" rx="3" fill="#25211c" stroke="#C5A46D" strokeOpacity="0.7" strokeWidth="1.5" />
            {/* Incense burner altar */}
            <rect x="64" y="98" width="20" height="58" fill="#2c261f" stroke="#C5A46D" strokeOpacity="0.75" strokeWidth="1.3" />
            <path d="M 56 98 L 92 98 L 84 86 L 64 86 Z" fill="#C5A46D" fillOpacity="0.35" stroke="#C5A46D" strokeOpacity="0.75" strokeWidth="1.1" />
            {/* Priest + 3 procession figures */}
            {[42, 118, 162, 206].map((x, idx) => (
              <g key={x}>
                <circle cx={x} cy={idx === 0 ? 58 : 62} r="12" fill="#2f2a24" stroke="#D8C8A8" strokeOpacity="0.7" strokeWidth="1.2" />
                <rect x={x - 13} y={idx === 0 ? 74 : 78} width="26" height={idx === 0 ? 82 : 78} fill="#2a251f" stroke="#C5A46D" strokeOpacity="0.56" strokeWidth="1.2" />
              </g>
            ))}
            <line x1="18" y1="158" x2="234" y2="158" stroke="#D8C8A8" strokeOpacity="0.5" strokeWidth="1.5" />
          </g>
        )}

        {type === 'palmyra-caravan-inscription' && (
          <g transform="translate(128 36)">
            {/* Great Colonnade column drum with honorific bilingual band (PAT 0294) */}
            <ellipse cx="72" cy="24" rx="56" ry="14" fill="#2b2620" stroke="#C5A46D" strokeOpacity="0.72" strokeWidth="1.4" />
            <path d="M 16 24 L 16 200 A 56 14 0 0 0 128 200 L 128 24" fill="#24201b" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.5" />
            {/* Projecting console bracket */}
            <path d="M 128 74 L 148 74 L 148 88 L 128 102 Z" fill="#2c261f" stroke="#C5A46D" strokeOpacity="0.82" strokeWidth="1.3" />
            {/* Bilingual inscribed lines on drum */}
            <rect x="28" y="88" width="88" height="82" fill="#1d1a16" stroke="#D8C8A8" strokeOpacity="0.34" strokeWidth="1" />
            {[102, 114, 126, 138, 150, 160].map((y, idx) => (
              <line
                key={y}
                x1="36"
                y1={y}
                x2={idx < 3 ? '108' : '100'}
                y2={y}
                stroke={idx < 3 ? '#D8C8A8' : '#C5A46D'}
                strokeOpacity="0.62"
                strokeWidth="1.2"
              />
            ))}
          </g>
        )}

        {type === 'palmyra-zenobia-coin' && (
          <g transform="translate(62 72)">
            {/* Two stylized schematic coin discs: obverse & reverse (BM 1974,1001.3) */}
            <g transform="translate(76 78)">
              <circle cx="0" cy="0" r="66" fill="#28231d" stroke="#C5A46D" strokeOpacity="0.88" strokeWidth="2.2" />
              <circle cx="0" cy="0" r="57" fill="none" stroke="#D8C8A8" strokeOpacity="0.36" strokeWidth="1" strokeDasharray="3 3" />
              {/* Stylized draped bust right */}
              <circle cx="-2" cy="-10" r="18" fill="#322b22" stroke="#D8C8A8" strokeOpacity="0.72" strokeWidth="1.3" />
              <path d="M -22 -24 Q 0 -36 16 -22" stroke="#C5A46D" strokeWidth="2.2" fill="none" />
              <path d="M -28 36 C -26 12 24 12 26 36 Z" fill="#2e2820" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.2" />
              <text x="0" y="50" fill="#C5A46D" fontSize="8.5" textAnchor="middle" letterSpacing="1">OBV</text>
            </g>
            <g transform="translate(202 78)">
              <circle cx="0" cy="0" r="66" fill="#25211b" stroke="#C5A46D" strokeOpacity="0.88" strokeWidth="2.2" />
              <circle cx="0" cy="0" r="57" fill="none" stroke="#D8C8A8" strokeOpacity="0.36" strokeWidth="1" strokeDasharray="3 3" />
              {/* Standing Juno Regina schematic with scepter */}
              <circle cx="0" cy="-26" r="9" fill="#322b22" stroke="#D8C8A8" strokeOpacity="0.7" strokeWidth="1.2" />
              <path d="M -12 -14 L 12 -14 L 16 32 L -16 32 Z" fill="#2d2720" stroke="#C5A46D" strokeOpacity="0.62" strokeWidth="1.2" />
              <line x1="20" y1="-26" x2="20" y2="34" stroke="#D8C8A8" strokeOpacity="0.78" strokeWidth="1.8" />
              <circle cx="-18" cy="-4" r="5" fill="none" stroke="#C5A46D" strokeOpacity="0.75" strokeWidth="1.2" />
              <text x="0" y="50" fill="#C5A46D" fontSize="8.5" textAnchor="middle" letterSpacing="1">REV</text>
            </g>
          </g>
        )}

        {type === 'rb-paris-mosaic' && (
          <g transform="translate(86 42)">
            {/* Square triclinium mosaic floor schematic (Louvre Ma 3443) */}
            <rect width="228" height="216" fill="#24201b" stroke="#C5A46D" strokeOpacity="0.78" strokeWidth="1.8" />
            <rect x="14" y="14" width="200" height="188" fill="none" stroke="#D8C8A8" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="5 3" />
            <rect x="30" y="30" width="168" height="156" fill="#2a241d" stroke="#C5A46D" strokeOpacity="0.62" strokeWidth="1.4" />
            {/* Stylized tesserae checkerboard border hints */}
            {[42, 62, 82, 102, 122, 142, 162, 182].map((x) => (
              <rect key={x} x={x} y="18" width="8" height="8" fill="#C5A46D" fillOpacity="0.45" />
            ))}
            {/* Five stylized figure silhouettes */}
            {[64, 96, 128, 158].map((x, idx) => (
              <g key={x}>
                <circle cx={x} cy={idx === 0 ? 96 : 86} r="10" fill="#322b23" stroke="#D8C8A8" strokeOpacity="0.7" strokeWidth="1.2" />
                <path d={`M ${x - 10} ${idx === 0 ? 108 : 98} L ${x + 10} ${idx === 0 ? 108 : 98} L ${x + 12} 156 L ${x - 12} 156 Z`} fill="#24201b" stroke="#C5A46D" strokeOpacity="0.58" strokeWidth="1.1" />
              </g>
            ))}
          </g>
        )}

        {type === 'rb-dura-aphrodite' && (
          <g transform="translate(132 34)">
            {/* Marble statue silhouette on plinth (Louvre AO 20126) */}
            <rect x="20" y="212" width="96" height="18" fill="#29241e" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.3" />
            <circle cx="68" cy="40" r="16" fill="#2f2a24" stroke="#D8C8A8" strokeOpacity="0.72" strokeWidth="1.4" />
            <path d="M 46 68 Q 68 58 90 68 L 96 146 L 40 146 Z" fill="#2a251f" stroke="#C5A46D" strokeOpacity="0.66" strokeWidth="1.3" />
            <path d="M 42 146 L 94 146 L 88 212 L 48 212 Z" fill="#25211c" stroke="#D8C8A8" strokeOpacity="0.58" strokeWidth="1.2" />
            {/* Stylized small turtle emblem at base */}
            <ellipse cx="96" cy="204" rx="12" ry="7" fill="#2c261f" stroke="#C5A46D" strokeOpacity="0.8" strokeWidth="1.2" />
          </g>
        )}

        {type === 'rb-dura-inscription' && (
          <g transform="translate(92 52)">
            {/* Carved Greek votive inscription block (Louvre AO 18200) */}
            <rect width="216" height="196" rx="2" fill="#26221d" stroke="#C5A46D" strokeOpacity="0.75" strokeWidth="1.6" />
            <rect x="14" y="14" width="188" height="168" fill="#1d1a16" stroke="#D8C8A8" strokeOpacity="0.34" strokeWidth="1" />
            {[40, 62, 84, 106, 128, 150].map((y, idx) => (
              <line key={y} x1="28" y1={y} x2={idx % 2 === 0 ? '186' : '168'} y2={y} stroke={idx === 0 ? '#C5A46D' : '#D8C8A8'} strokeOpacity="0.65" strokeWidth="1.8" />
            ))}
            <text x="108" y="176" fill="#C5A46D" fontSize="9" textAnchor="middle" letterSpacing="1.5">153 CE · GREEK</text>
          </g>
        )}

        {type === 'rb-syrian-glass' && (
          <g transform="translate(132 34)">
            {/* Mold-blown grape-cluster glass bottle silhouette (Met 17.194.252) */}
            <rect x="52" y="16" width="32" height="12" rx="3" fill="#2a363c" stroke="#9FC0D1" strokeOpacity="0.75" strokeWidth="1.4" />
            <path d="M 58 28 L 58 76 L 78 76 L 78 28" fill="#243036" stroke="#9FC0D1" strokeOpacity="0.72" strokeWidth="1.4" />
            {/* Grape cluster body */}
            <ellipse cx="68" cy="144" rx="46" ry="62" fill="#222e35" stroke="#9FC0D1" strokeOpacity="0.7" strokeWidth="1.5" />
            {[
              [52, 114], [68, 114], [84, 114],
              [44, 134], [60, 134], [76, 134], [92, 134],
              [52, 154], [68, 154], [84, 154],
              [60, 174], [76, 174], [68, 192],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="7.5" fill="#2e3f48" stroke="#C5A46D" strokeOpacity="0.52" strokeWidth="1" />
            ))}
          </g>
        )}

        {type === 'rb-philip-coin' && (
          <g transform="translate(62 72)">
            {/* Schematic Roman imperial antoninianus (RIC IV.3, 2b) */}
            <g transform="translate(76 78)">
              <circle cx="0" cy="0" r="66" fill="#2a241d" stroke="#C5A46D" strokeOpacity="0.9" strokeWidth="2.2" />
              <circle cx="0" cy="0" r="57" fill="none" stroke="#D8C8A8" strokeOpacity="0.34" strokeWidth="1" strokeDasharray="3 3" />
              {/* Radiate crown motif */}
              <path d="M -24 -16 L -32 -32 L -12 -24 L 0 -38 L 12 -24 L 26 -30 L 18 -14" fill="none" stroke="#C5A46D" strokeWidth="1.6" />
              <circle cx="0" cy="-6" r="16" fill="#322b22" stroke="#D8C8A8" strokeOpacity="0.7" strokeWidth="1.3" />
              <path d="M -28 36 C -24 14 24 14 28 36 Z" fill="#2d261e" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.2" />
              <text x="0" y="50" fill="#C5A46D" fontSize="8.5" textAnchor="middle">OBV</text>
            </g>
            <g transform="translate(202 78)">
              <circle cx="0" cy="0" r="66" fill="#26211b" stroke="#C5A46D" strokeOpacity="0.9" strokeWidth="2.2" />
              <circle cx="0" cy="0" r="57" fill="none" stroke="#D8C8A8" strokeOpacity="0.34" strokeWidth="1" strokeDasharray="3 3" />
              {/* Seated emperor on curule chair holding globe */}
              <circle cx="-4" cy="-24" r="9" fill="#322b22" stroke="#D8C8A8" strokeOpacity="0.7" strokeWidth="1.2" />
              <rect x="-18" y="-12" width="32" height="30" fill="#2d261e" stroke="#C5A46D" strokeOpacity="0.6" strokeWidth="1.2" />
              <circle cx="24" cy="-14" r="6.5" fill="none" stroke="#C5A46D" strokeWidth="1.4" />
              <text x="0" y="50" fill="#C5A46D" fontSize="8.5" textAnchor="middle">REV</text>
            </g>
          </g>
        )}

        {type === 'rb-phoenix-mosaic' && (
          <g transform="translate(64 46)">
            {/* Early Byzantine mosaic of the Phoenix & scattered roses (Louvre Ma 3442) */}
            <rect width="272" height="208" fill="#24201b" stroke="#C5A46D" strokeOpacity="0.75" strokeWidth="1.6" />
            <rect x="14" y="14" width="244" height="180" fill="#2a241e" stroke="#D8C8A8" strokeOpacity="0.38" strokeWidth="1.2" />
            {/* Scattered rose tesserae dots */}
            {[
              [42, 42], [228, 42], [42, 168], [228, 168], [86, 36], [186, 36], [86, 174], [186, 174],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5.5" fill="#9E5E4B" fillOpacity="0.75" stroke="#C5A46D" strokeOpacity="0.55" strokeWidth="1" />
            ))}
            {/* Central radiant phoenix silhouette on stylized peak */}
            <circle cx="136" cy="74" r="24" fill="none" stroke="#C5A46D" strokeOpacity="0.72" strokeWidth="1.4" strokeDasharray="4 3" />
            <path d="M 136 58 C 118 82 104 98 118 122 L 154 122 C 168 98 154 82 136 58 Z" fill="#362c22" stroke="#F5F1E8" strokeOpacity="0.65" strokeWidth="1.3" />
            <polygon points="104,158 136,122 168,158" fill="#221e19" stroke="#C5A46D" strokeOpacity="0.65" strokeWidth="1.3" />
          </g>
        )}

        {type === 'rb-riha-paten' && (
          <g transform="translate(104 54)">
            {/* Circular silver-gilt Byzantine paten schematic (Dumbarton Oaks BZ.1924.5) */}
            <circle cx="96" cy="96" r="88" fill="#2a2722" stroke="#C5A46D" strokeOpacity="0.9" strokeWidth="2.4" />
            <circle cx="96" cy="96" r="76" fill="#211f1b" stroke="#D8C8A8" strokeOpacity="0.55" strokeWidth="1.2" />
            <circle cx="96" cy="96" r="62" fill="none" stroke="#C5A46D" strokeOpacity="0.38" strokeWidth="1" strokeDasharray="3 4" />
            {/* Stylized altar + symmetrical figures motif */}
            <rect x="74" y="102" width="44" height="24" fill="#2f2a22" stroke="#C5A46D" strokeOpacity="0.75" strokeWidth="1.3" />
            {[54, 78, 114, 138].map((x) => (
              <g key={x}>
                <circle cx={x} cy="72" r="7" fill="#353028" stroke="#D8C8A8" strokeOpacity="0.7" strokeWidth="1.1" />
                <line x1={x} y1="80" x2={x} y2="104" stroke="#C5A46D" strokeOpacity="0.62" strokeWidth="2" />
              </g>
            ))}
          </g>
        )}

        {type === 'rb-symeon-token' && (
          <g transform="translate(116 66)">
            {/* Small round clay eulogia token (Walters 48.1938) */}
            <circle cx="84" cy="84" r="74" fill="#3c2d23" stroke="#C5A46D" strokeOpacity="0.82" strokeWidth="2" />
            <circle cx="84" cy="84" r="62" fill="#34261d" stroke="#D8C8A8" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 3" />
            {/* Central stylite column & saint bust */}
            <rect x="74" y="64" width="20" height="68" fill="#261c16" stroke="#C5A46D" strokeOpacity="0.78" strokeWidth="1.3" />
            <circle cx="84" cy="52" r="10" fill="#2b2019" stroke="#F5F1E8" strokeOpacity="0.68" strokeWidth="1.2" />
            {/* Flanking angel wing hints */}
            <path d="M 42 54 Q 60 40 68 62 M 126 54 Q 108 40 100 62" fill="none" stroke="#D8C8A8" strokeOpacity="0.6" strokeWidth="1.4" />
          </g>
        )}

        {type === 'heritage-brocade' && (
          <g transform="translate(74 48)">
            {/* Schematic brocaded silk textile fragment (Met 09.50.2764) */}
            <rect width="252" height="204" fill="#2e1e1c" stroke="#C5A46D" strokeOpacity="0.8" strokeWidth="1.8" />
            <rect x="14" y="14" width="224" height="176" fill="none" stroke="#C5A46D" strokeOpacity="0.4" strokeDasharray="5 4" />
            {[56, 126, 196].map((cx) =>
              [62, 142].map((cy) => (
                <g key={`${cx}-${cy}`} transform={`translate(${cx} ${cy})`}>
                  <polygon points="0,-24 18,0 0,24 -18,0" fill="#3d2723" stroke="#C5A46D" strokeWidth="1.5" />
                  <polygon points="0,-13 9,0 0,13 -9,0" fill="none" stroke="#F5F1E8" strokeOpacity="0.55" strokeWidth="1" />
                  <circle cx="0" cy="0" r="3" fill="#C5A46D" />
                </g>
              ))
            )}
          </g>
        )}

        {type === 'heritage-qalamun-dress' && (
          <g transform="translate(96 34)">
            {/* Schematic festive embroidered dress silhouette (Met C.I.53.21.4) */}
            <path
              d="M 78 24 L 130 24 L 194 64 L 178 96 L 146 80 L 160 220 L 48 220 L 62 80 L 30 96 L 14 64 Z"
              fill="#262129"
              stroke="#C5A46D"
              strokeWidth="1.8"
            />
            <rect x="82" y="54" width="44" height="62" fill="#3c2627" stroke="#D8C8A8" strokeOpacity="0.65" strokeDasharray="3 2" />
            {[146, 168, 190].map((y) => (
              <line key={y} x1="66" y1={y} x2="142" y2={y} stroke="#C5A46D" strokeOpacity="0.72" strokeWidth="1.8" strokeDasharray="6 4" />
            ))}
            <line x1="104" y1="24" x2="104" y2="54" stroke="#F5F1E8" strokeOpacity="0.55" strokeWidth="1.5" />
          </g>
        )}

        {type === 'heritage-oud' && (
          <g transform="translate(106 30)">
            {/* Schematic traditional Syrian oud (Met 89.4.374) */}
            <ellipse cx="94" cy="158" rx="64" ry="74" fill="#35261a" stroke="#C5A46D" strokeWidth="2.2" />
            <ellipse cx="94" cy="158" rx="50" ry="60" fill="none" stroke="#D8C8A8" strokeOpacity="0.28" strokeDasharray="4 4" />
            <rect x="81" y="28" width="26" height="66" fill="#241911" stroke="#C5A46D" strokeWidth="1.5" />
            <path d="M 81 28 L 62 8 L 88 8 L 94 28" fill="#241911" stroke="#C5A46D" strokeWidth="1.5" />
            <circle cx="94" cy="136" r="18" fill="#18130e" stroke="#C5A46D" strokeWidth="1.6" />
            <circle cx="94" cy="136" r="11" fill="none" stroke="#D8C8A8" strokeOpacity="0.5" strokeDasharray="2 2" />
            <rect x="68" y="198" width="52" height="8" rx="2" fill="#201710" stroke="#C5A46D" />
            {[86, 90, 94, 98, 102].map((x) => (
              <line key={x} x1={x} y1="28" x2={x} y2="198" stroke="#F5F1E8" strokeOpacity="0.45" strokeWidth="0.9" />
            ))}
          </g>
        )}

        {type === 'heritage-damascus-room' && (
          <g transform="translate(56 42)">
            {/* Schematic Damascus Room interior paneling & central fountain (Met 1970.170) */}
            <rect width="288" height="216" fill="#1f1a15" stroke="#C5A46D" strokeWidth="1.8" />
            {[18, 96, 174].map((x) => (
              <g key={x}>
                <path
                  d={`M ${x} 166 L ${x} 66 Q ${x + 30} 34 ${x + 60} 66 L ${x + 60} 166 Z`}
                  fill="#2a2219"
                  stroke="#C5A46D"
                  strokeOpacity="0.7"
                  strokeWidth="1.4"
                />
                <rect x={x + 12} y="82" width="36" height="62" fill="#201a14" stroke="#D8C8A8" strokeOpacity="0.35" />
              </g>
            ))}
            {/* Lower dado & marble fountain */}
            <rect x="0" y="166" width="288" height="50" fill="#26201a" stroke="#C5A46D" strokeOpacity="0.5" />
            <polygon points="144,174 176,192 144,210 112,192" fill="#28373d" stroke="#C5A46D" strokeWidth="1.5" />
          </g>
        )}

        {type === 'heritage-garments-group' && (
          <g transform="translate(46 58)">
            {/* Schematic ensemble of regional Syrian garments (Met C.I.39.91.6a-e) */}
            {[
              { x: 0, fill: '#2a2229', accent: '#C5A46D' },
              { x: 108, fill: '#2b201b', accent: '#D8C8A8' },
              { x: 216, fill: '#1f2829', accent: '#C5A46D' },
            ].map((gItem, idx) => (
              <g key={idx} transform={`translate(${gItem.x} ${idx === 1 ? -10 : 6})`}>
                <path
                  d="M 28 18 L 62 18 L 90 42 L 80 62 L 66 52 L 72 162 L 18 162 L 24 52 L 10 62 L 0 42 Z"
                  fill={gItem.fill}
                  stroke={gItem.accent}
                  strokeWidth="1.6"
                />
                <line x1="45" y1="18" x2="45" y2="152" stroke={gItem.accent} strokeOpacity="0.5" strokeDasharray="4 4" />
              </g>
            ))}
          </g>
        )}

        {type === 'heritage-qudoud' && (
          <g transform="translate(56 54)">
            {/* Schematic intangible music symbol for Al-Qudoud al-Halabiya (UNESCO 01578) */}
            <rect width="288" height="192" rx="4" fill="#1e1b17" stroke="#C5A46D" strokeOpacity="0.55" strokeWidth="1.4" />
            {[56, 80, 104, 128, 152].map((y) => (
              <line key={y} x1="26" y1={y} x2="262" y2={y} stroke="#C5A46D" strokeOpacity="0.28" strokeWidth="1.2" />
            ))}
            <path
              d="M 38 118 Q 88 46 138 104 T 250 90"
              fill="none"
              stroke="#C5A46D"
              strokeWidth="2.8"
            />
            {[68, 118, 168, 218].map((x, i) => (
              <circle key={x} cx={x} cy={i % 2 === 0 ? 86 : 112} r="7" fill="#C5A46D" fillOpacity="0.78" />
            ))}
            <text x="144" y="176" textAnchor="middle" fill="#D8C8A8" fontSize="11">
              UNESCO ICH · 01578 (2021)
            </text>
          </g>
        )}

        {type === 'heritage-shadow-play' && (
          <g transform="translate(56 46)">
            {/* Schematic illuminated screen & shadow puppets (UNESCO 01368) */}
            <rect width="288" height="208" fill="#1b1815" stroke="#C5A46D" strokeWidth="1.8" />
            <rect x="20" y="20" width="248" height="150" fill="#3a2f1d" stroke="#C5A46D" strokeOpacity="0.7" />
            {/* Silhouette puppets */}
            <g fill="#12100e" stroke="#D8C8A8" strokeOpacity="0.3" strokeWidth="0.9">
              <circle cx="96" cy="70" r="14" />
              <path d="M 78 88 L 114 88 L 120 144 L 72 144 Z" />
              <circle cx="192" cy="74" r="13" />
              <path d="M 176 90 L 208 90 L 214 146 L 170 146 Z" />
            </g>
            <line x1="96" y1="144" x2="96" y2="170" stroke="#C5A46D" strokeWidth="1.5" />
            <line x1="192" y1="146" x2="192" y2="170" stroke="#C5A46D" strokeWidth="1.5" />
            <text x="144" y="192" textAnchor="middle" fill="#D8C8A8" fontSize="11">
              UNESCO USL · 01368 (2018)
            </text>
          </g>
        )}

        {type === 'heritage-glassblowing' && (
          <g transform="translate(64 40)">
            {/* Schematic blowpipe & molten blown glass vessel (UNESCO 01956) */}
            <line x1="22" y1="148" x2="148" y2="88" stroke="#9E9689" strokeWidth="5" strokeLinecap="round" />
            <path d="M 142 91 Q 186 52 214 86 Q 238 118 198 148 Q 160 174 142 128 Z" fill="#234857" fillOpacity="0.72" stroke="#C5A46D" strokeWidth="2" />
            <ellipse cx="188" cy="112" rx="18" ry="26" fill="#5aa1b8" fillOpacity="0.22" />
            {/* Furnace glow hint */}
            <path d="M 28 206 Q 136 178 244 206" fill="none" stroke="#b65d3f" strokeOpacity="0.7" strokeWidth="2" strokeDasharray="5 4" />
            <text x="136" y="232" textAnchor="middle" fill="#D8C8A8" fontSize="11">
              UNESCO USL · 01956 (2023)
            </text>
          </g>
        )}

        {type === 'heritage-ghar-soap' && (
          <g transform="translate(56 48)">
            {/* Schematic stacked Aleppo Ghar soap cubes (UNESCO 02132) */}
            <rect width="288" height="204" fill="#1d1e19" stroke="#C5A46D" strokeOpacity="0.55" strokeWidth="1.5" />
            {[
              [48, 112], [116, 112], [184, 112],
              [82, 72], [150, 72],
            ].map(([x, y], i) => (
              <g key={i} transform={`translate(${x} ${y})`}>
                <rect width="58" height="44" rx="2" fill="#6b7448" fillOpacity={0.62 + (i % 2) * 0.14} stroke="#C5A46D" strokeWidth="1.4" />
                <rect x="14" y="13" width="30" height="18" fill="none" stroke="#F5F1E8" strokeOpacity="0.45" strokeDasharray="2 2" />
              </g>
            ))}
            <text x="144" y="182" textAnchor="middle" fill="#D8C8A8" fontSize="11">
              UNESCO ICH · 02132 (2024)
            </text>
          </g>
        )}

        {type === 'heritage-damascene-rose' && (
          <g transform="translate(100 40)">
            {/* Schematic Damascene rose motif (UNESCO 01369) */}
            <g transform="translate(100 96)">
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <ellipse
                  key={deg}
                  cx="0"
                  cy="-38"
                  rx="22"
                  ry="32"
                  transform={`rotate(${deg})`}
                  fill="#6e2e3b"
                  fillOpacity="0.65"
                  stroke="#C5A46D"
                  strokeWidth="1.4"
                />
              ))}
              <circle cx="0" cy="0" r="20" fill="#8b3b4b" stroke="#D8C8A8" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="8" fill="#C5A46D" />
            </g>
            <text x="100" y="216" textAnchor="middle" fill="#D8C8A8" fontSize="11">
              UNESCO ICH · 01369 (2019)
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
