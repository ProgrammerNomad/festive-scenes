import styles from "./Festival.module.css";

function Deer({ x, y, index }) {
  return (
    <g transform={"translate(" + x + " " + y + ")"}>
      <g
        className={styles.bound}
        style={{ animationDelay: -index * 0.22 + "s" }}
      >
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {[0, 1].map((side) => (
            <g key={side} stroke={side ? "#82401e" : "#472719"} strokeWidth="6">
              <path
                className={side ? styles.stride : styles.kick}
                d="M6 5 L-4 22 -30 29"
              />
              <path
                className={side ? styles.kick : styles.stride}
                d="M47 4 L66 20 87 14"
              />
            </g>
          ))}
          <path
            stroke="#643115"
            strokeWidth="3"
            d="M66-39Q40-49 40-70M51-48l-15-8-4-9M47-54l5-13M66-39q-9-16 1-30m-3 15 10-8"
          />
        </g>
        <path
          fill="url(#fur)"
          d="M-4-10l-11-11Q-4-22 4-17Q17-23 36-17Q49-14 55-36L48-47Q57-48 61-41Q68-48 76-38L90-34Q92-23 72-26Q61 14 44 12Q33 8 19 12Q-8 17-4-10"
        />
        <path
          fill="#ffe7bb"
          d="M71-27Q64 8 44 12Q58 4 61-23ZM-4-10l-10-10 15 6"
        />
        <circle cx="70" cy="-37" r="2" fill="#17131a" />
        <circle
          cx="89"
          cy="-33"
          r={index === 2 ? 5 : 3}
          fill={index === 2 ? "#ff3732" : "#2b1a11"}
        />
        <path stroke="#b30921" strokeWidth="6" d="M51-27L68-18" />
        <circle cx="63" cy="-17" r="4" fill="#ffcf48" />
      </g>
    </g>
  );
}

export default function Sleigh() {
  return (
    <svg aria-hidden="true" className={styles.flight} viewBox="0 0 640 220">
      <defs>
        <linearGradient id="fur" x2="0" y2="1">
          <stop stopColor="#542819" />
          <stop offset=".56" stopColor="#b36632" />
          <stop offset="1" stopColor="#e8ab63" />
        </linearGradient>
        <linearGradient id="velvet" x2="0" y2="1">
          <stop stopColor="#ff4343" />
          <stop offset=".7" stopColor="#b20b27" />
          <stop offset="1" stopColor="#760918" />
        </linearGradient>
        <linearGradient id="brass">
          <stop stopColor="#b36513" />
          <stop offset=".45" stopColor="#fff0a6" />
          <stop offset="1" stopColor="#eb9528" />
        </linearGradient>
      </defs>
      <g stroke="url(#brass)" strokeWidth="2" fill="none">
        <path d="M183 116Q244 129 319 89Q380 103 448 78Q514 84 577 67" />
        <path d="M182 120Q238 142 319 91Q380 117 448 80Q514 97 577 69" />
      </g>
      <path fill="#13554b" d="M45 82l41-13 18 52-41 10Z" />
      <path stroke="#ffda64" strokeWidth="7" d="M65 74l16 49M49 100l42-13" />
      <path
        fill="#9b252b"
        d="M33 124Q14 89 46 74L31 56 65 61 54 74Q100 82 90 132Z"
      />
      <path fill="url(#velvet)" d="M84 141Q68 70 116 70L141 91 166 135Z" />
      <path fill="#ffbe92" d="M96 48h35l9 15-9 15H95Z" />
      <path
        fill="white"
        d="M93 48Q79 72 104 89L126 84 152 101Q151 71 131 66Q110 79 107 49Z"
      />
      <circle cx="126" cy="58" r="2.6" />
      <path fill="url(#velvet)" d="M65 44Q100-11 133 47L92 54 96 37Z" />
      <path
        stroke="white"
        strokeWidth="10"
        strokeLinecap="round"
        d="M91 53L133 47"
      />
      <circle cx="65" cy="44" r="8" fill="white" />
      <path
        d="M105 91Q119 124 165 98"
        stroke="#e21b33"
        strokeWidth="20"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M157 93l5 17" stroke="white" strokeWidth="9" />
      <ellipse cx="174" cy="97" rx="13" ry="9" fill="#163d37" />
      <path
        d="M169 95Q218 125 322 86"
        stroke="#76442c"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M12 97Q79 143 208 113L175 157H72Q37 154 12 97Z"
        fill="url(#velvet)"
        stroke="url(#brass)"
        strokeWidth="6"
      />
      <path
        d="M32 112Q70 141 179 123M78 156L65 176M157 156L169 176M38 176H208Q248 174 231 151Q220 141 218 157"
        stroke="url(#brass)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      {[0, 1, 2].map((i) => (
        <Deer key={i} index={i} x={258 + i * 129} y={109 - i * 11} />
      ))}
    </svg>
  );
}
