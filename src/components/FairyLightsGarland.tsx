import React from 'react';

const BULB_COLORS = ['#F5C451', '#E11D48', '#10B981', '#F5C451', '#E11D48', '#10B981'];
const BULB_XS = Array.from({ length: 20 }, (_, i) => 30 + i * 60);

export const FairyLightsGarland: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  if (!enabled) return null;

  const wireSegments = Array.from(
    { length: 20 },
    (_, i) => `Q ${30 + i * 60} 15 ${(i + 1) * 60} 4`,
  ).join(' ');

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none w-full overflow-hidden bg-transparent select-none"
    >
      <svg
        viewBox="0 0 1200 22"
        preserveAspectRatio="xMidYMin slice"
        className="block h-5 w-full"
        fill="none"
      >
        <path
          d={`M 0 4 ${wireSegments}`}
          stroke="#15803D"
          strokeWidth="1.4"
          strokeOpacity="0.45"
        />
        {BULB_XS.map((cx, idx) => {
          const color = BULB_COLORS[idx % BULB_COLORS.length];
          const cls = idx % 2 === 0 ? 'bulb-a' : 'bulb-b';
          return (
            <g key={cx} style={{ color }} className={cls}>
              <rect x={cx - 1.6} y={8} width="3.2" height="2.4" rx="0.6" fill="#1F2937" />
              <circle cx={cx} cy={13.2} r="3.4" fill={color} />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
