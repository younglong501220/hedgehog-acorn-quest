import React from 'react';

export type HeroAbility = 'Normal' | 'Fly' | 'Express' | 'Umbrella';

interface BigGuardianProps {
  roaring?: boolean;
}

/** Grandpa Hoo: the giant owl guardian of the old camphor tree */
export const BigGuardian: React.FC<BigGuardianProps> = ({ roaring = false }) => (
  <div className="w-full h-full relative select-none">
    <svg viewBox="0 0 200 240" width="100%" height="100%">
      {/* Wings (spread when hooting) */}
      <path d={roaring ? 'M30,120 Q-10,80 8,40 Q40,70 52,110 Z' : 'M38,120 Q20,160 40,205 Q55,170 56,125 Z'} fill="#7a5a3a" stroke="#4e3620" strokeWidth="3" />
      <path d={roaring ? 'M170,120 Q210,80 192,40 Q160,70 148,110 Z' : 'M162,120 Q180,160 160,205 Q145,170 144,125 Z'} fill="#7a5a3a" stroke="#4e3620" strokeWidth="3" />
      {/* Ear tufts */}
      <path d="M58,52 L46,14 L80,40 Z" fill="#8b6a48" stroke="#4e3620" strokeWidth="2.5" />
      <path d="M142,52 L154,14 L120,40 Z" fill="#8b6a48" stroke="#4e3620" strokeWidth="2.5" />
      {/* Body */}
      <ellipse cx="100" cy="135" rx="70" ry="95" fill="#9a7650" stroke="#4e3620" strokeWidth="3" />
      {/* Speckled chest */}
      <ellipse cx="100" cy="160" rx="48" ry="62" fill="#efe2c4" />
      <g fill="#b79468">
        <path d="M80,130 q5,6 10,0" /><path d="M105,130 q5,6 10,0" /><path d="M90,150 q5,6 10,0" />
        <path d="M70,170 q5,6 10,0" /><path d="M115,170 q5,6 10,0" /><path d="M95,190 q5,6 10,0" />
      </g>
      {/* Face disc */}
      <ellipse cx="78" cy="88" rx="26" ry="24" fill="#d9c29a" />
      <ellipse cx="122" cy="88" rx="26" ry="24" fill="#d9c29a" />
      {/* Big amber eyes */}
      <circle cx="78" cy="88" r="15" fill="#f5b938" stroke="#4e3620" strokeWidth="2" />
      <circle cx="122" cy="88" r="15" fill="#f5b938" stroke="#4e3620" strokeWidth="2" />
      <circle cx="78" cy="88" r="7" fill="#1c1410" />
      <circle cx="122" cy="88" r="7" fill="#1c1410" />
      <circle cx="75" cy="85" r="2.5" fill="#ffffff" />
      <circle cx="119" cy="85" r="2.5" fill="#ffffff" />
      {/* Beak */}
      <path d={roaring ? 'M92,104 L108,104 L100,128 Z' : 'M93,104 L107,104 L100,120 Z'} fill="#e9a23b" stroke="#8a5a14" strokeWidth="2" />
      {/* Feet on branch */}
      <rect x="40" y="222" width="120" height="10" rx="5" fill="#5b3f22" />
      <g fill="#e9a23b"><circle cx="80" cy="222" r="6" /><circle cx="120" cy="222" r="6" /></g>
    </svg>
  </div>
);

interface PlayerHeroProps {
  ability: HeroAbility;
}

/** Kuri the little hedgehog, the player character */
const Hedgehog: React.FC<{ x?: number; y?: number; scale?: number }> = ({ x = 0, y = 0, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* Spines */}
    <path d="M14,70 L6,52 L22,58 L18,38 L34,48 L36,28 L50,42 L58,24 L66,42 L80,30 L80,50 L96,44 L90,62 L104,62 L94,76 Z" fill="#7b5b3f" stroke="#4a331f" strokeWidth="2.5" strokeLinejoin="round" />
    {/* Body */}
    <ellipse cx="58" cy="84" rx="42" ry="38" fill="#8c6a4a" stroke="#4a331f" strokeWidth="2.5" />
    {/* Face & belly */}
    <ellipse cx="58" cy="96" rx="28" ry="26" fill="#f6e4c8" />
    <circle cx="47" cy="84" r="4.5" fill="#1d1510" />
    <circle cx="69" cy="84" r="4.5" fill="#1d1510" />
    <circle cx="45.5" cy="82.5" r="1.4" fill="#ffffff" />
    <circle cx="67.5" cy="82.5" r="1.4" fill="#ffffff" />
    <ellipse cx="58" cy="95" rx="5" ry="4" fill="#3a2418" />
    <ellipse cx="40" cy="96" rx="5" ry="3" fill="#f4a3a3" opacity="0.8" />
    <ellipse cx="76" cy="96" rx="5" ry="3" fill="#f4a3a3" opacity="0.8" />
    <path d="M52,104 Q58,109 64,104" stroke="#3a2418" strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* Feet */}
    <ellipse cx="42" cy="122" rx="9" ry="5" fill="#5e4430" />
    <ellipse cx="74" cy="122" rx="9" ry="5" fill="#5e4430" />
  </g>
);

export const PlayerHero: React.FC<PlayerHeroProps> = ({ ability }) => {
  if (ability === 'Normal') {
    return (
      <svg viewBox="0 0 120 140" width="100%" height="100%" className="drop-shadow-md">
        <Hedgehog />
        {/* Sack of acorns */}
        <ellipse cx="98" cy="92" rx="15" ry="18" fill="#e8dcbf" stroke="#aa9369" strokeWidth="2.5" />
        <circle cx="100" cy="78" r="3" fill="#8c5826" />
      </svg>
    );
  }

  if (ability === 'Fly') {
    return (
      <svg viewBox="0 0 130 160" width="100%" height="100%" className="drop-shadow-lg">
        {/* Spinning maple-seed wings held overhead */}
        <line x1="65" y1="40" x2="65" y2="10" stroke="#6b4423" strokeWidth="3" />
        <path d="M65,10 Q30,0 10,16 Q40,20 65,12 Z" fill="#e26d2b" stroke="#9a3f12" strokeWidth="2" />
        <path d="M65,10 Q100,0 120,16 Q90,20 65,12 Z" fill="#f08a3c" stroke="#9a3f12" strokeWidth="2" />
        <circle cx="65" cy="10" r="5" fill="#7a3a12" />
        <Hedgehog x={7} y={24} />
        <path d="M20,150 Q30,140 40,150 M90,150 Q100,140 110,150" stroke="#a5d8ff" strokeWidth="2.5" fill="none" />
      </svg>
    );
  }

  if (ability === 'Express') {
    return (
      <svg viewBox="0 0 220 140" width="100%" height="100%" className="drop-shadow-lg">
        {/* Giant flying squirrel gliding, Kuri riding on its back */}
        <path d="M20,70 Q60,30 110,40 Q160,30 200,70 Q160,95 110,90 Q60,95 20,70 Z" fill="#b98552" stroke="#6b4423" strokeWidth="3" />
        <ellipse cx="110" cy="72" rx="40" ry="20" fill="#f1dfc0" />
        <circle cx="196" cy="62" r="16" fill="#b98552" stroke="#6b4423" strokeWidth="2.5" />
        <path d="M188,48 L192,36 L200,48 Z" fill="#b98552" stroke="#6b4423" strokeWidth="2" />
        <circle cx="200" cy="60" r="3.5" fill="#1d1510" />
        <circle cx="211" cy="66" r="2.5" fill="#3a2418" />
        <path d="M20,70 Q-5,60 4,40 Q14,58 30,62" fill="#b98552" stroke="#6b4423" strokeWidth="2.5" />
        <Hedgehog x={70} y={-30} scale={0.6} />
        <path d="M30,110 L60,105 M40,122 L80,116" stroke="#a5d8ff" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }

  // Umbrella state: holding a big lotus leaf in the rain
  return (
    <svg viewBox="0 0 130 170" width="100%" height="100%" className="drop-shadow-lg">
      <path d="M8,48 Q65,-10 122,48 Q100,40 88,48 Q76,40 65,48 Q54,40 42,48 Q30,40 8,48 Z" fill="#4caf50" stroke="#2e7d32" strokeWidth="3" />
      <path d="M65,8 L65,48 M30,30 L65,48 M100,30 L65,48" stroke="#2e7d32" strokeWidth="1.5" />
      <line x1="65" y1="48" x2="65" y2="90" stroke="#2e7d32" strokeWidth="4" />
      <Hedgehog x={7} y={40} />
      <g stroke="#7ec8e3" strokeWidth="2.5" strokeDasharray="5,4">
        <line x1="4" y1="56" x2="0" y2="74" /><line x1="126" y1="56" x2="122" y2="74" />
      </g>
    </svg>
  );
};

/** Aoi: a girl in a bucket hat and green overalls */
export const GirlCharacter: React.FC = () => (
  <svg viewBox="0 0 100 130" width="100%" height="100%" className="drop-shadow-md">
    {/* Short bob hair */}
    <path d="M26,52 Q24,26 50,24 Q76,26 74,52 Q74,64 66,66 L34,66 Q26,64 26,52 Z" fill="#2f2a3a" />
    {/* Bucket hat */}
    <ellipse cx="50" cy="30" rx="34" ry="9" fill="#5fa8d3" stroke="#2f6f96" strokeWidth="1.5" />
    <path d="M30,30 Q32,10 50,10 Q68,10 70,30 Z" fill="#7cc0e6" stroke="#2f6f96" strokeWidth="1.5" />
    {/* Face */}
    <circle cx="50" cy="52" r="18" fill="#fedcc2" />
    <circle cx="43" cy="51" r="2.6" fill="#2d221c" />
    <circle cx="57" cy="51" r="2.6" fill="#2d221c" />
    <ellipse cx="38" cy="57" rx="3.5" ry="2.2" fill="#f98075" opacity="0.7" />
    <ellipse cx="62" cy="57" rx="3.5" ry="2.2" fill="#f98075" opacity="0.7" />
    <path d="M46,60 Q50,63 54,60" stroke="#b34e3f" strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* Yellow T-shirt and green overalls */}
    <rect x="34" y="70" width="32" height="12" fill="#facc15" rx="4" />
    <path d="M32,78 L68,78 L72,106 L28,106 Z" fill="#4d9a5b" stroke="#2f6b3a" strokeWidth="1.5" />
    <rect x="44" y="84" width="12" height="8" rx="2" fill="#3c7f49" />
    {/* Legs and red rain boots */}
    <rect x="35" y="104" width="9" height="16" fill="#fedcc2" rx="4" />
    <rect x="56" y="104" width="9" height="16" fill="#fedcc2" rx="4" />
    <rect x="32" y="116" width="14" height="9" rx="3" fill="#dc2626" />
    <rect x="54" y="116" width="14" height="9" rx="3" fill="#dc2626" />
  </svg>
);

/** A few curious fireflies with glowing tails */
export const FireflySprites: React.FC = () => (
  <svg viewBox="0 0 170 100" width="100%" height="100%" className="drop-shadow-lg">
    {[{ x: 40, y: 55, s: 1 }, { x: 105, y: 40, s: 0.8 }, { x: 145, y: 62, s: 0.6 }].map((f, i) => (
      <g key={i} transform={`translate(${f.x} ${f.y}) scale(${f.s})`}>
        <circle cx="0" cy="12" r="16" fill="#fef08a" opacity="0.35" />
        <ellipse cx="0" cy="10" rx="7" ry="9" fill="#fde047" />
        <ellipse cx="0" cy="-4" rx="8" ry="9" fill="#3f3a2e" />
        <ellipse cx="-9" cy="-8" rx="9" ry="5" fill="#e0f2fe" opacity="0.8" transform="rotate(-25)" />
        <ellipse cx="9" cy="-8" rx="9" ry="5" fill="#e0f2fe" opacity="0.8" transform="rotate(25)" />
        <circle cx="-3" cy="-6" r="2" fill="#fff" />
        <circle cx="3" cy="-6" r="2" fill="#fff" />
        <path d="M-3,-14 L-7,-22 M3,-14 L7,-22" stroke="#3f3a2e" strokeWidth="1.5" />
      </g>
    ))}
  </svg>
);

export const StormCloud: React.FC = () => (
  <svg viewBox="0 0 220 140" width="100%" height="100%" className="drop-shadow-2xl">
    {/* Dark thunderous cloud puff */}
    <path
      d="M40,80 Q15,80 15,55 Q15,30 45,30 Q55,6 90,12 Q125,2 145,25 Q175,12 190,35 Q210,40 205,70 Q215,90 185,90 Z"
      fill="#232d3d"
      stroke="#121822"
      strokeWidth="3"
    />
    {/* Golden Lightning Bolt */}
    <polygon points="105,75 88,105 104,105 92,135 125,95 110,95" fill="#ffd147" stroke="#e09e19" strokeWidth="2" filter="drop-shadow(0 0 8px #ffd147)" />
    {/* Rain and Gust */}
    <line x1="40" y1="95" x2="25" y2="125" stroke="#7ec8e3" strokeWidth="3" strokeDasharray="6,4" />
    <line x1="70" y1="98" x2="55" y2="128" stroke="#7ec8e3" strokeWidth="3" strokeDasharray="6,4" />
    <line x1="140" y1="95" x2="125" y2="125" stroke="#7ec8e3" strokeWidth="3" strokeDasharray="6,4" />
    <line x1="170" y1="98" x2="155" y2="128" stroke="#7ec8e3" strokeWidth="3" strokeDasharray="6,4" />
  </svg>
);

export const GoldenAcornsPile: React.FC = () => (
  <svg viewBox="0 0 240 180" width="100%" height="100%" className="drop-shadow-2xl">
    <defs>
      <radialGradient id="goldAcornShine" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stopColor="#fff3a8" />
        <stop offset="50%" stopColor="#f5b838" />
        <stop offset="100%" stopColor="#b36e14" />
      </radialGradient>
      <linearGradient id="acornCapGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#6e3f16" />
        <stop offset="100%" stopColor="#422207" />
      </linearGradient>
    </defs>

    {/* Sparkle Glints */}
    <polygon points="120,20 125,32 137,37 125,42 120,54 115,42 103,37 115,32" fill="#ffffff" filter="drop-shadow(0 0 6px #fff)" />
    <polygon points="50,60 53,68 61,71 53,74 50,82 47,74 39,71 47,68" fill="#ffd54f" />
    <polygon points="190,40 193,48 201,51 193,54 190,62 187,54 179,51 187,48" fill="#ffd54f" />

    {/* Acorn 1 (Left) */}
    <g transform="translate(35, 80) rotate(-22)">
      <ellipse cx="25" cy="36" rx="20" ry="26" fill="url(#goldAcornShine)" stroke="#8c4e09" strokeWidth="2.5" />
      <path d="M4,22 Q25,5 46,22 Z" fill="url(#acornCapGrad)" stroke="#381c04" strokeWidth="2" />
      <line x1="25" y1="7" x2="25" y2="0" stroke="#381c04" strokeWidth="3.5" strokeLinecap="round" />
    </g>

    {/* Acorn 2 (Right) */}
    <g transform="translate(130, 75) rotate(20)">
      <ellipse cx="25" cy="36" rx="20" ry="26" fill="url(#goldAcornShine)" stroke="#8c4e09" strokeWidth="2.5" />
      <path d="M4,22 Q25,5 46,22 Z" fill="url(#acornCapGrad)" stroke="#381c04" strokeWidth="2" />
      <line x1="25" y1="7" x2="25" y2="0" stroke="#381c04" strokeWidth="3.5" strokeLinecap="round" />
    </g>

    {/* Acorn 3 (Center Golden Masterpiece) */}
    <g transform="translate(85, 60)">
      <ellipse cx="30" cy="42" rx="25" ry="32" fill="url(#goldAcornShine)" stroke="#8c4e09" strokeWidth="3" />
      <path d="M5,26 Q30,6 55,26 Z" fill="url(#acornCapGrad)" stroke="#381c04" strokeWidth="2.5" />
      <line x1="30" y1="9" x2="30" y2="0" stroke="#381c04" strokeWidth="4" strokeLinecap="round" />
      {/* Acorn cap scales */}
      <circle cx="22" cy="18" r="3" fill="#542e0e" />
      <circle cx="32" cy="17" r="3" fill="#542e0e" />
      <circle cx="39" cy="20" r="3" fill="#542e0e" />
    </g>
  </svg>
);
