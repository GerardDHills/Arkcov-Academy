// A house crest: the superpower emblem in the house color inside a shield.
export default function HouseCrest({ house, size = 56 }) {
  if (!house) return null;
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 48 55" role="img" aria-label={`${house.name} crest`}>
      <path d="M24 2 44 9v18c0 13-9 22-20 26C13 49 4 40 4 27V9L24 2Z" fill={house.color} stroke="#E6C27A" strokeWidth="1.6" />
      <path d="M24 6 40 11.6V27c0 10.6-7.2 18-16 21.4C15.2 45 8 37.6 8 27V11.6L24 6Z" fill="rgba(8,16,39,.28)" />
      <g transform="translate(12 13)">
        <path d={house.emblem} fill="none" stroke="#FBF7EF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}
