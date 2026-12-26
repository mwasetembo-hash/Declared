import { PAIR_INFO } from '../data/forexData';

function Row({ label, value, valueClass = '' }: { label: string; value: string; valueClass?: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-0.5">
      <span className="text-gray-400 text-xs whitespace-nowrap">{label}</span>
      <span className={`text-xs font-semibold ${valueClass}`}>{value}</span>
    </div>
  );
}

export default function TrendPanel() {
  const strength = PAIR_INFO.trendStrength;
  const isDown = PAIR_INFO.trendDirection === 'Down';
  const isSell = PAIR_INFO.lastSignal === 'Sell';

  return (
    <div
      className="absolute top-3 left-3 z-10 rounded border border-white/10 backdrop-blur-sm"
      style={{ background: 'rgba(5,10,25,0.82)', minWidth: 168 }}
    >
      <div className="px-3 pt-2 pb-1 border-b border-white/10">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-gray-300 text-xs">Trend Strength</span>
          <span className="text-[#ffd700] text-xs font-bold ml-auto">
            {strength}% (STRONG)
          </span>
        </div>
        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full"
            style={{
              width: `${strength}%`,
              background: 'linear-gradient(90deg, #ef5350, #ffd700)',
            }}
          />
        </div>
      </div>
      <div className="px-3 py-2 space-y-0.5">
        <Row
          label="Trend Direction:"
          value={PAIR_INFO.trendDirection}
          valueClass={isDown ? 'text-[#ef5350]' : 'text-[#26a69a]'}
        />
        <Row
          label="Last Signal:"
          value={PAIR_INFO.lastSignal}
          valueClass={isSell ? 'text-[#ff6d00]' : 'text-[#26a69a]'}
        />
        <Row
          label="Current Pair:"
          value={PAIR_INFO.pair}
          valueClass="text-white"
        />
        <Row
          label="Current Timeframe:"
          value={PAIR_INFO.timeframe}
          valueClass="text-white"
        />
        <div className="pt-1 border-t border-white/10 mt-1">
          <span className="text-gray-500 text-[10px] font-mono">{PAIR_INFO.currentTime}</span>
        </div>
      </div>
    </div>
  );
}
