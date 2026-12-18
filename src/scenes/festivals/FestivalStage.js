import { harvest } from "./Harvest";
import { celebrations } from "./Celebrations";
import { heritage } from "./Heritage";
import { many, Place } from "./Art";
import s from "./Scenes.module.css";

export const artwork = { ...harvest, ...celebrations, ...heritage };
const groups = {
  river: "chhath cheti onam nanak nowruz saptami ravidas dol",
  fields: "vaisakhi bohag bhogi pongal magh vishu ugadi gudi govardhan vasant",
  mountain: "shivaratri gobind holika mahavir ashura friday gandhi parsi",
  city: "independence milad adha hijri ramadan lunar karwa ambedkar passover",
  courtyard:
    "ganesh ram navratri durga ashtami navami dussehra naraka dhanteras bhai rath easter",
};
export function FestivalStage({ id }) {
  const Art = artwork[id];
  const kind = Object.keys(groups).find((k) =>
    groups[k].split(" ").includes(id),
  );
  const seed = [...id].reduce((a, c) => a + c.charCodeAt(0), 0);

  return (
    <>
      <svg
        viewBox="-1400 0 2800 210"
        preserveAspectRatio="xMidYMax slice"
        className={s.horizon}
      >
        <defs>
          <radialGradient id="fest-halo">
            <stop stopColor="#fff5aa" />
            <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="fest-ground" x2="0" y2="1">
            <stop stopColor="var(--far)" />
            <stop offset=".8" stopColor="var(--near)" />
          </linearGradient>
        </defs>
        {many(30, (i) => (
          <circle
            key={i}
            cx={((i * 183) % 1790) - 894}
            cy={19 + ((i * seed) % 101)}
            r={1 + (i % 3)}
            className={s.twinkle}
            style={{ animationDelay: -i * 0.42 + "s" }}
            fill="var(--accent)"
          />
        ))}
        {kind === "mountain" ? (
          many(15, (i) => (
            <Place
              key={i}
              x={i * 190 - 1330}
              y={172}
              size={0.72 + ((i * seed) % 7) * 0.08}
            >
              <path fill="var(--far)" d="M-178 0L0-124 178 0Z" />
              <path fill="var(--near)" opacity=".54" d="M0-124L178 0H-24Z" />
              <path d="M-49-90L0-124 49-90 17-98-8-84-18-98Z" fill="#f3f6fa" />
            </Place>
          ))
        ) : (
          <path
            d={
              "M-1400 96Q-1010 " +
              (seed % 88) +
              " -690 103T-150 108T440 108T1400 89V210H-1400Z"
            }
            fill="var(--far)"
            opacity=".53"
          />
        )}
        {kind === "city" &&
          many(49, (i) => (
            <Place
              x={i * 58 - 1392}
              y={160}
              key={i}
              size={0.65 + ((i * seed) % 9) * 0.07}
            >
              <path fill="var(--far)" d="M-35 0V-96H-19V-106H12V-83H35V0Z" />
              {many(3, (j) => (
                <path
                  key={j}
                  transform={"translate(0 " + j * 19 + ")"}
                  d="M-23-67h44"
                  stroke="#ffdf8b"
                  strokeWidth="7"
                  strokeDasharray="7 10"
                />
              ))}
            </Place>
          ))}
        {kind === "courtyard" &&
          many(26, (i) => (
            <Place x={i * 111 - 1387} y={161} key={i} size={i % 2 ? 1 : 0.78}>
              <path
                fill="var(--far)"
                d="M-69 0V-72L0-112 69-72V0H34V-32Q0-93-34-32V0Z"
              />
              <path
                d="M-65-72L0-110 65-72"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="4"
                strokeDasharray="3 8"
              />
            </Place>
          ))}
        {kind === "fields" && (
          <>
            <path
              fill="#659457"
              d="M-1400 94Q-700 190-360 101T180 103T900 115T1400 91V210H-1400Z"
            />
            {many(92, (i) => (
              <path
                key={i}
                transform={"translate(" + (i * 28 - 1280) + " 155)"}
                fill="var(--accent)"
                d="M0 0Q-3-37-20-53Q-5-50 0-26Q1-49 20-56Q6-39 0 0"
              />
            ))}
          </>
        )}
        <path
          d={
            kind === "river"
              ? "M-1400 125H1400V210H-1400Z"
              : "M-1400 150Q-890 102-484 139T140 144T770 134T1400 133V210H-1400Z"
          }
          fill="url(#fest-ground)"
        />
        {kind === "river" && (
          <g className={s.water}>
            {many(70, (i) => (
              <path
                key={i}
                d={
                  "M" +
                  (((i * 131) % 1800) - 900) +
                  " " +
                  (132 + ((i * 13) % 73)) +
                  "h" +
                  (10 + (i % 5) * 11)
                }
                stroke="#ffe6a8"
                opacity=".55"
                strokeLinecap="round"
                strokeWidth="3"
              />
            ))}
          </g>
        )}
        {kind === "fields" &&
          many(12, (i) => (
            <path
              key={i}
              d={"M" + (i * 206 - 1190) + " 235Q-9 135 -16 130"}
              stroke="var(--accent)"
              strokeWidth="6"
              fill="none"
              opacity=".24"
            />
          ))}
        {kind === "courtyard" && (
          <path
            d="M-1400 186H1400"
            stroke="var(--accent)"
            strokeWidth="5"
            strokeDasharray="2 15"
            opacity=".7"
          />
        )}
      </svg>
      <svg
        className={s.art}
        viewBox="0 0 600 210"
        preserveAspectRatio="xMidYMid meet"
      >
        <ellipse cx="300" cy="169" rx="154" ry="10" fill="#120d392b" />
        <g transform="translate(300 161)">
          <Art />
        </g>
      </svg>
    </>
  );
}
