export function FeatureIcon({ name }) {
  const common = {
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }

  switch (name) {
    case 'compass':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M15.5 8.5l-2 5-5 2 2-5z" />
        </svg>
      )
    case 'layers':
      return (
        <svg {...common}>
          <path d="M12 3l9 5-9 5-9-5z" />
          <path d="M3 12l9 5 9-5" />
          <path d="M3 16l9 5 9-5" />
        </svg>
      )
    case 'checklist':
      return (
        <svg {...common}>
          <path d="M9 11l3 3L22 4" />
          <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
        </svg>
      )
    case 'bookmark':
      return (
        <svg {...common}>
          <path d="M19 21l-7-4-7 4V5a2 2 0 012-2h10a2 2 0 012 2z" />
          <path d="M9 8h6" />
        </svg>
      )
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
        </svg>
      )
  }
}

export default function HeroEvidenceArt() {
  return (
    <div className="evidence-art" aria-hidden="true">
      <svg viewBox="0 0 560 480" className="evidence-art__svg" role="presentation">
        <defs>
          <linearGradient id="ev-card-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1b3a64" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0b1b33" stopOpacity="0.95" />
          </linearGradient>
          <linearGradient id="ev-gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f3dfb6" />
            <stop offset="50%" stopColor="#c6a15b" />
            <stop offset="100%" stopColor="#8d6a2a" />
          </linearGradient>
          <linearGradient id="ev-glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id="ev-drive" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#243d63" />
            <stop offset="100%" stopColor="#10233f" />
          </linearGradient>
          <radialGradient id="ev-platter" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#3b5a88" />
            <stop offset="70%" stopColor="#162a47" />
            <stop offset="100%" stopColor="#0c1a30" />
          </radialGradient>
        </defs>

        <circle cx="280" cy="238" r="205" fill="none" stroke="#c6a15b" strokeOpacity="0.16" strokeDasharray="4 8" />
        <circle cx="280" cy="238" r="168" fill="none" stroke="#c6a15b" strokeOpacity="0.12" />

        <g opacity="0.18" stroke="#c6a15b" strokeWidth="1">
          <path d="M40 120h80M40 360h100M440 90h80M430 400h90" />
          <circle cx="120" cy="120" r="3" fill="#c6a15b" />
          <circle cx="140" cy="360" r="3" fill="#c6a15b" />
          <circle cx="440" cy="90" r="3" fill="#c6a15b" />
          <circle cx="430" cy="400" r="3" fill="#c6a15b" />
        </g>

        <g>
          <rect x="96" y="88" width="368" height="300" rx="20" fill="url(#ev-card-bg)" stroke="#c6a15b" strokeOpacity="0.45" strokeWidth="1.5" />
          <rect x="116" y="108" width="328" height="38" rx="8" fill="rgba(198,161,91,0.12)" />
          <circle cx="136" cy="127" r="5" fill="#c6a15b" />
          <text x="150" y="132" fill="#f3dfb6" fontSize="12" fontFamily="Inter, sans-serif" letterSpacing="2">FORENSIC IMAGE ACQUISITION</text>
          <rect x="368" y="118" width="60" height="18" rx="9" fill="rgba(198,161,91,0.25)" />
          <text x="378" y="131" fill="#f3dfb6" fontSize="10" fontFamily="Inter, sans-serif">LOCKED</text>
        </g>

        <g>
          <rect x="120" y="166" width="210" height="160" rx="16" fill="url(#ev-drive)" stroke="#c6a15b" strokeOpacity="0.55" />
          <rect x="134" y="180" width="182" height="112" rx="12" fill="#0b192e" stroke="#2b4a77" />
          <circle cx="225" cy="236" r="42" fill="url(#ev-platter)" stroke="#c6a15b" strokeWidth="1.5" strokeOpacity="0.8" />
          <circle cx="225" cy="236" r="28" fill="none" stroke="#c6a15b" strokeOpacity="0.3" />
          <circle cx="225" cy="236" r="10" fill="url(#ev-gold)" />
          <path d="M225 236l38 -26" stroke="url(#ev-gold)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="225" cy="236" r="4" fill="#0e203b" />
          <rect x="142" y="300" width="8" height="14" rx="2" fill="#c6a15b" opacity="0.8" />
          <rect x="156" y="300" width="8" height="14" rx="2" fill="#c6a15b" opacity="0.45" />
          <rect x="170" y="300" width="8" height="14" rx="2" fill="#c6a15b" opacity="0.8" />
          <text x="238" y="312" fill="#9fb3cf" fontSize="10" fontFamily="monospace">BIT-FOR-BIT COPY</text>
        </g>

        <g>
          <rect x="346" y="168" width="98" height="128" rx="10" fill="url(#ev-glass)" stroke="#c6a15b" strokeOpacity="0.5" />
          <rect x="346" y="168" width="98" height="26" rx="10" fill="rgba(198,161,91,0.28)" />
          <text x="357" y="185" fill="#f3dfb6" fontSize="10" fontFamily="Inter, sans-serif" fontWeight="700" letterSpacing="1">CUSTODY SEAL</text>
          <g stroke="#f3dfb6" strokeWidth="2">
            <path d="M360 210v22M366 210v22M371 210v22M378 210v22M385 210v22M393 210v22M397 210v22M405 210v22M413 210v22M423 210v22M429 210v22" />
          </g>
          <text x="360" y="248" fill="#e7eef8" fontSize="10" fontFamily="monospace">EVD-2026-084</text>
          <path d="M360 268h70" stroke="#c6a15b" strokeOpacity="0.6" strokeWidth="1" />
          <text x="360" y="284" fill="#9fb3cf" fontSize="9" fontFamily="Inter, sans-serif">CHAIN VERIFIED</text>
        </g>

        <g>
          <rect x="120" y="342" width="324" height="32" rx="8" fill="rgba(8,19,36,0.7)" />
          <text x="132" y="362" fill="#dcc089" fontSize="11" fontFamily="monospace">SHA-256  9f2c4a...b81e  ✓</text>
          <text x="352" y="362" fill="#9fb3cf" fontSize="10" fontFamily="monospace">MATCH 100%</text>
        </g>

        <g className="evidence-art__float evidence-art__float--top">
          <rect x="298" y="36" width="186" height="52" rx="12" fill="#fbf8f1" stroke="#c6a15b" strokeWidth="1.5" />
          <circle cx="324" cy="62" r="13" fill="#e9f4ec" />
          <path d="M318 62l4 4 8-9" stroke="#2f7a4f" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <text x="346" y="59" fill="#0e203b" fontSize="12" fontFamily="Inter, sans-serif" fontWeight="700">Integrity Verified</text>
          <text x="346" y="75" fill="#5b6676" fontSize="10" fontFamily="Inter, sans-serif">Original hash preserved</text>
        </g>

        <g className="evidence-art__float evidence-art__float--bottom">
          <rect x="22" y="248" width="138" height="54" rx="12" fill="#fbf8f1" stroke="#c6a15b" strokeWidth="1.5" />
          <circle cx="46" cy="275" r="12" fill="rgba(198,161,91,0.2)" />
          <path d="M46 267v8l5 3" stroke="#a9853f" strokeWidth="2" fill="none" strokeLinecap="round" />
          <text x="65" y="272" fill="#0e203b" fontSize="11" fontFamily="Inter, sans-serif" fontWeight="700">Custody Log</text>
          <text x="65" y="288" fill="#5b6676" fontSize="10" fontFamily="Inter, sans-serif">Time-stamped</text>
        </g>

        <g>
          <circle cx="444" cy="318" r="36" fill="rgba(198,161,91,0.14)" stroke="url(#ev-gold)" strokeWidth="6" />
          <line x1="470" y1="344" x2="498" y2="372" stroke="url(#ev-gold)" strokeWidth="10" strokeLinecap="round" />
          <text x="426" y="316" fill="#f3dfb6" fontSize="11" fontFamily="monospace">01</text>
          <text x="430" y="330" fill="#f3dfb6" fontSize="11" fontFamily="monospace">10</text>
        </g>
      </svg>
    </div>
  )
}
