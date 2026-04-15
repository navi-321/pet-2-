import React from 'react';

const MascotHero: React.FC = () => {
  return (
    <div className="relative w-full max-w-lg mx-auto select-none" aria-hidden="true">
      {/* Garden Scene Background */}
      <svg
        viewBox="0 0 520 420"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto"
      >
        {/* Soft cream background */}
        <rect width="520" height="420" fill="#FAFAF8" rx="20" />

        {/* Soft gradient overlay */}
        <defs>
          <radialGradient id="gardenGrad" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F2EFE9" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#E8E2D9" stopOpacity="0.4" />
          </radialGradient>
          <radialGradient id="leafGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#8FA68E" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#8FA68E" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="520" height="420" fill="url(#gardenGrad)" rx="20" />

        {/* Distant garden hills */}
        <path
          d="M0 320 Q80 280 160 300 Q240 260 320 290 Q400 270 520 300 L520 420 L0 420 Z"
          fill="#8FA68E"
          opacity="0.12"
        />
        <path
          d="M0 340 Q100 310 200 330 Q300 300 400 320 Q460 305 520 320 L520 420 L0 420 Z"
          fill="#6B7B4C"
          opacity="0.08"
        />

        {/* Ground / horizon line */}
        <line x1="0" y1="322" x2="520" y2="322" stroke="#8FA68E" strokeOpacity="0.15" strokeWidth="1" />

        {/* ─── GARDEN DESIGNER CHARACTER (center) ─── */}
        {/* Boots */}
        <rect x="234" y="365" width="22" height="35" rx="6" fill="#4A5E52" />
        <rect x="264" y="365" width="22" height="35" rx="6" fill="#4A5E52" />
        
        {/* Pants */}
        <rect x="228" y="295" width="68" height="80" rx="8" fill="#6B7B4C" />
        
        {/* Apron */}
        <path d="M225 235 L295 235 L300 360 L220 360 Z" fill="#8FA68E" opacity="0.95" />
        {/* Apron pocket */}
        <rect x="238" y="305" width="32" height="24" rx="4" fill="#6B826A" stroke="#6B7B4C" strokeWidth="1" />
        {/* Apron tie strings */}
        <path d="M225 245 Q210 250 205 265" stroke="#6B7B4C" strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M295 245 Q310 250 315 265" stroke="#6B7B4C" strokeWidth="3" fill="none" strokeLinecap="round" />
        
        {/* Shirt (rolled sleeves) */}
        <rect x="220" y="190" width="82" height="60" rx="10" fill="#A8C4A7" />
        
        {/* Left arm holding plant */}
        <path d="M220 210 Q195 220 180 240 Q175 250 182 255 Q190 260 198 250 Q208 235 225 225 Z" fill="#A8C4A7" />
        {/* Right arm */}
        <path d="M302 210 Q320 220 325 235 Q320 245 310 240 Q302 230 302 210 Z" fill="#A8C4A7" />
        
        {/* Rolled sleeve cuffs */}
        <rect x="218" y="220" width="20" height="8" rx="4" fill="#8FA68E" />
        <rect x="304" y="220" width="20" height="8" rx="4" fill="#8FA68E" />
        
        {/* Head */}
        <ellipse cx="261" cy="170" rx="34" ry="32" fill="#E8E2D9" />
        
        {/* Hair */}
        <path d="M227 160 Q236 135 261 132 Q286 135 295 160 Q288 145 261 142 Q234 145 227 160 Z" fill="#2C3E33" />
        
        {/* Eyes */}
        <ellipse cx="249" cy="167" rx="5" ry="5.5" fill="#fff" />
        <circle cx="250" cy="168" r="3" fill="#2C3E33" />
        <circle cx="251" cy="167" r="1" fill="#fff" opacity="0.7" />
        <ellipse cx="273" cy="167" rx="5" ry="5.5" fill="#fff" />
        <circle cx="274" cy="168" r="3" fill="#2C3E33" />
        <circle cx="275" cy="167" r="1" fill="#fff" opacity="0.7" />
        
        {/* Eyebrows */}
        <path d="M244 160 Q249 157 254 160" stroke="#2C3E33" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M268 160 Q273 157 278 160" stroke="#2C3E33" strokeWidth="2" fill="none" strokeLinecap="round" />
        
        {/* Warm smile */}
        <path d="M251 178 Q261 185 271 178" stroke="#4A5E52" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        
        {/* Ears */}
        <ellipse cx="227" cy="173" rx="6" ry="8" fill="#D4CFC4" />
        <ellipse cx="295" cy="173" rx="6" ry="8" fill="#D4CFC4" />
        
        {/* Wide-brim garden hat */}
        <ellipse cx="261" cy="142" rx="50" ry="12" fill="#2D5A3D" />
        <path d="M221 142 Q261 105 301 142" fill="#3D7A52" />
        
        {/* ─── PLANT in hand (glowing leaf) ─── */}
        {/* Glow halo */}
        <ellipse cx="175" cy="252" rx="22" ry="22" fill="url(#leafGlowGrad)" />
        {/* Pot */}
        <path d="M162 260 L160 275 Q160 280 165 280 L185 280 Q190 280 190 275 L188 260 Z" fill="#8B7355" />
        {/* Plant stem */}
        <line x1="175" y1="260" x2="175" y2="235" stroke="#6B7B4C" strokeWidth="3" strokeLinecap="round" />
        {/* Leaves */}
        <ellipse cx="165" cy="245" rx="12" ry="6" fill="#6B7B4C" transform="rotate(-30 165 245)" />
        <ellipse cx="185" cy="248" rx="12" ry="6" fill="#8FA68E" transform="rotate(30 185 248)" />
        <ellipse cx="175" cy="235" rx="10" ry="5" fill="#A8C4A7" className="leaf-glow" />

        {/* ─── DECORATIVE PLANTS around scene ─── */}
        {/* Large potted plant left */}
        <ellipse cx="100" cy="340" rx="25" ry="8" fill="#E8E2D9" opacity="0.5" />
        <path d="M85 340 L80 370 Q80 375 85 375 L115 375 Q120 375 120 370 L115 340 Z" fill="#8B7355" />
        {/* Plant leaves */}
        <ellipse cx="85" cy="320" rx="15" ry="8" fill="#6B7B4C" transform="rotate(-45 85 320)" />
        <ellipse cx="115" cy="318" rx="15" ry="8" fill="#8FA68E" transform="rotate(45 115 318)" />
        <ellipse cx="100" cy="305" rx="12" ry="6" fill="#A8C4A7" />
        
        {/* Small plant right */}
        <ellipse cx="400" cy="350" rx="20" ry="6" fill="#E8E2D9" opacity="0.5" />
        <path d="M388 350 L385 375 Q385 378 390 378 L410 378 Q415 378 415 375 L412 350 Z" fill="#A09080" />
        <ellipse cx="395" cy="335" rx="12" ry="6" fill="#6B7B4C" transform="rotate(-30 395 335)" />
        <ellipse cx="405" cy="333" rx="12" ry="6" fill="#8FA68E" transform="rotate(30 405 333)" />
        
        {/* Garden tools leaning nearby */}
        {/* Shovel */}
        <line x1="420" y1="370" x2="430" y2="280" stroke="#8B7355" strokeWidth="4" strokeLinecap="round" />
        <path d="M425 275 Q435 265 440 275 Q445 285 435 290 Q425 285 425 275" fill="#A09080" />
        
        {/* Rake handle */}
        <line x1="445" y1="370" x2="452" y2="290" stroke="#6B7B4C" strokeWidth="3" strokeLinecap="round" />
        <line x1="445" y1="295" x2="460" y2="295" stroke="#6B7B4C" strokeWidth="2" />
        <line x1="448" y1="295" x2="448" y2="305" stroke="#6B7B4C" strokeWidth="2" />
        <line x1="455" y1="295" x2="455" y2="305" stroke="#6B7B4C" strokeWidth="2" />

        {/* ─── Subtle texture strokes ─── */}
        <line x1="50" y1="380" x2="100" y2="380" stroke="#8FA68E" strokeWidth="0.5" opacity="0.2" />
        <line x1="350" y1="385" x2="420" y2="385" stroke="#8FA68E" strokeWidth="0.5" opacity="0.2" />
        <line x1="450" y1="200" x2="500" y2="200" stroke="#8FA68E" strokeWidth="0.5" opacity="0.15" />
      </svg>
    </div>
  );
};

export default MascotHero;