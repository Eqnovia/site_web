import { useText } from '../locales';

const clients = [78, 142, 206];

/** Schéma de principe : champ solaire et stockage, poste moyenne tension, clients industriels. */
export function GridSchematic() {
  const { schematic } = useText().utility.park;
  return (
    <figure className="figure schematic">
      <svg viewBox="0 0 460 290" role="img" aria-label={schematic.label}>
        <g className="schematic-lines">
          <rect x="20" y="44" width="76" height="52" />
          <path d="m20 44 38 26-38 26" />
          <rect x="20" y="188" width="76" height="52" />
          <path d="M42 199v30M70 199v30" />
          <path d="M52 206v16M80 206v16" strokeWidth="4" />
          <path d="M96 70h28v144H96M124 142h68" />
          <circle cx="206" cy="142" r="14" />
          <circle cx="224" cy="142" r="14" />
          <path d="M238 142h62" />
          {clients.map((y) => (
            <g key={y}>
              <path d={`M300 ${y}h36`} />
              <rect x="336" y={y - 13} width="26" height="26" />
            </g>
          ))}
          <path d="M300 50v184" strokeWidth="5" />
        </g>
        <g className="schematic-nodes">
          <circle cx="124" cy="142" r="4.5" />
          {clients.map((y) => (
            <circle key={y} cx="300" cy={y} r="4.5" />
          ))}
        </g>
        <text x="20" y="32">{schematic.field}</text>
        <text className="is-value" x="20" y="121">{schematic.fieldValue}</text>
        <text x="20" y="176">{schematic.storage}</text>
        <text className="is-value" x="20" y="265">{schematic.storageValue}</text>
        <text className="is-middle" x="215" y="114">{schematic.substation}</text>
        <text className="is-middle" x="215" y="178">{schematic.voltage}</text>
        <text className="is-middle" x="300" y="36">{schematic.zone}</text>
        {clients.map((y) => (
          <text key={y} x="371" y={y + 4}>{schematic.client}</text>
        ))}
      </svg>
      <figcaption>{schematic.caption}</figcaption>
    </figure>
  );
}
