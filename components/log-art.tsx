/**
 * Small drawings for the projects that have no picture of their own. Each one shows what the project does,
 * in the project's colour: they stand in for a cover, and never pretend to be a screenshot.
 */
import type { JSX } from "react"

export type ArtName = "bricks" | "waveform" | "shadow" | "belts" | "island" | "cards"

const Bricks = () => {
  const gone = ["1-3", "2-2", "2-3", "2-4", "3-1", "3-3", "3-4", "3-6", "0-7", "3-7", "2-7"]
  return (
    <>
      {[0, 1, 2, 3].flatMap((r) =>
        Array.from({ length: 9 }, (_, c) =>
          gone.includes(`${r}-${c}`) ? null : (
            <rect
              key={`${r}-${c}`}
              x={25 + c * 30.2}
              y={24 + r * 17}
              width={27}
              height={13}
              rx={2.5}
              fill="currentColor"
              opacity={1 - r * 0.2}
            />
          )
        )
      )}
      <path d="M150 152 L127 118 L139 93" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="1.5" strokeDasharray="2 5" />
      <circle cx="139" cy="90" r="5" fill="#fff" />
      <rect x="122" y="154" width="58" height="7" rx="3.5" fill="#fff" />
    </>
  )
}

/* one track of a level: the swapped stretch is the one in colour, on the beat */
const HEIGHTS = [10, 16, 24, 15, 30, 22, 12, 26, 38, 20, 14, 30, 46, 64, 40, 72, 88, 54, 96, 70, 44, 84, 102, 60, 78, 50, 90, 66, 36, 58, 28, 18, 32, 22, 12, 26, 16, 34, 20, 10, 18, 12]
const Waveform = () => (
  <>
    {HEIGHTS.map((h, i) => {
      const mine = i > 11 && i < 30
      return (
        <rect
          key={i}
          x={13 + i * 7.05}
          y={82 - h / 2}
          width={3.6}
          height={h}
          rx={1.8}
          fill={mine ? "currentColor" : "#fff"}
          opacity={mine ? 1 : 0.2}
        />
      )
    })}
    <path d="M94.5 22 V142 M222 22 V142" stroke="currentColor" strokeOpacity=".55" strokeDasharray="3 4" />
    {Array.from({ length: 11 }, (_, i) => (
      <circle key={i} cx={16 + i * 28.6} cy={157} r={i > 2 && i < 8 ? 3.4 : 2} fill={i > 2 && i < 8 ? "currentColor" : "#fff"} opacity={i > 2 && i < 8 ? 1 : 0.3} />
    ))}
  </>
)

/* a form field at the bottom of nested shadow roots */
const Shadow = () => (
  <>
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect
        key={i}
        x={18 + i * 21}
        y={13 + i * 11.6}
        width={284 - i * 42}
        height={154 - i * 23.2}
        rx={12 - i * 1.4}
        fill="currentColor"
        fillOpacity={0.035}
        stroke="currentColor"
        strokeOpacity={0.22 + i * 0.13}
        strokeWidth={1.4}
      />
    ))}
    <rect x="137" y="83" width="28" height="14" rx="3" fill="currentColor" />
    <path d="M174 83 V97" stroke="#fff" strokeWidth="2" />
  </>
)

/* three belts, three speeds */
const Belts = () => (
  <>
    {[
      { y: 22, gap: 44, label: "½×", o: 0.45 },
      { y: 71, gap: 27, label: "1×", o: 0.7 },
      { y: 120, gap: 15, label: "4×", o: 1 },
    ].map(({ y, gap, label, o }) => (
      <g key={y}>
        <rect x="36" y={y} width="196" height="38" rx="5" fill="#fff" fillOpacity=".05" />
        {Array.from({ length: Math.floor(180 / gap) }, (_, i) => (
          <path
            key={i}
            d={`M${48 + i * gap} ${y + 9} l8 10 l-8 10`}
            fill="none"
            stroke="currentColor"
            strokeOpacity={o}
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
        <text x="262" y={y + 25} fill="#fff" fillOpacity={0.35 + o * 0.6} fontSize="17" fontWeight="600" textAnchor="middle">
          {label}
        </text>
      </g>
    ))}
  </>
)

/* four greens, big pixels: 32 x 18 */
const ISLAND = [
  "................................",
  "......................222.......",
  ".....................22222......",
  "....11111............22222......",
  "...1111111...........22222......",
  "......................222.......",
  "............33.33...............",
  "..........333333333..........111",
  ".........33..333..33......111111",
  ".............3.3................",
  "............33..................",
  "............33..................",
  "...........33...................",
  "........22222222222.............",
  ".....2222222222222222...........",
  "11111111111111111111111111111111",
  "33333313333333331333333333133333",
  "33133333333313333333313333333313",
]
const GREENS: Record<string, string> = { "1": "#4f7a2c", "2": "#a3e635", "3": "#1d3a1a" }
const Island = () => (
  <>
    <rect width="320" height="180" fill="#d9f29b" />
    {ISLAND.flatMap((row, y) =>
      [...row.matchAll(/([123])\1*/g)].map((m) => (
        <rect key={`${y}-${m.index}`} x={m.index * 10} y={y * 10} width={m[0].length * 10} height={10.4} fill={GREENS[m[1]]} />
      ))
    )}
  </>
)

const Cards = () => (
  <>
    <g transform="translate(98 22) rotate(-9 42 66)">
      <rect width="86" height="126" rx="9" fill="#f4f4f1" />
      <text x="11" y="29" fontSize="25" fontWeight="600" fill="#0a0a0b">A</text>
      <path d="M43 42 C49 53 64 60 64 73 C64 82 53 85 46.5 78 C46.5 85 48.5 89 53 92 H33 C37.500 89 39.500 85 39.500 78 C33 85 22 82 22 73 C22 60 37 53 43 42 Z" fill="#0a0a0b" />
    </g>
    <g transform="translate(150 30) rotate(8 42 66)">
      <rect width="86" height="126" rx="9" fill="#f4f4f1" stroke="#0a0a0b" strokeOpacity=".2" />
      <text x="11" y="29" fontSize="25" fontWeight="600" fill="currentColor">J</text>
      <path d="M43 42 L64 70 L43 98 L22 70 Z" fill="currentColor" />
    </g>
  </>
)

const ART: Record<ArtName, () => JSX.Element> = {
  bricks: Bricks,
  waveform: Waveform,
  shadow: Shadow,
  belts: Belts,
  island: Island,
  cards: Cards,
}

export function LogArt({ name, color, className }: { name: ArtName; color: string; className?: string }) {
  const Drawing = ART[name]
  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
      style={{ color, background: "#111113" }}
    >
      <Drawing />
    </svg>
  )
}
