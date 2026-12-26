import { Clock, BarChart2 } from 'lucide-react';
import { PAIR_INFO } from '../data/forexData';

const TIMEFRAMES = ['M1', 'M5', 'M15', 'M30', 'H1', 'H4', 'D1', 'W1'];
const PAIRS = ['GBPJPY', 'EURUSD', 'USDJPY', 'GBPUSD', 'AUDUSD', 'USDCHF'];

interface Props {
  activePair: string;
  activeTimeframe: string;
  onPairChange: (p: string) => void;
  onTimeframeChange: (tf: string) => void;
}

export default function ChartHeader({ activePair, activeTimeframe, onPairChange, onTimeframeChange }: Props) {
  return (
    <div className="flex flex-wrap items-center gap-3 px-4 py-2 border-b border-white/10"
      style={{ background: 'rgba(5,10,25,0.9)' }}>
      <div className="flex items-center gap-2">
        <BarChart2 className="w-4 h-4 text-[#ffd700]" />
        <span className="text-white font-bold text-sm tracking-wide">Massive Forex Profit</span>
      </div>
      <div className="h-4 w-px bg-white/20 hidden sm:block" />
      <div className="flex gap-1 flex-wrap">
        {PAIRS.map(p => (
          <button
            key={p}
            onClick={() => onPairChange(p)}
            className={`px-2 py-0.5 rounded text-xs font-mono transition-colors ${
              p === activePair
                ? 'bg-[#ffd700] text-black font-bold'
                : 'text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="h-4 w-px bg-white/20 hidden sm:block" />
      <div className="flex gap-1">
        {TIMEFRAMES.map(tf => (
          <button
            key={tf}
            onClick={() => onTimeframeChange(tf)}
            className={`px-2 py-0.5 rounded text-xs font-mono transition-colors ${
              tf === activeTimeframe
                ? 'bg-[#26a69a] text-white font-bold'
                : 'text-gray-400 hover:text-white hover:bg-white/10'
            }`}
          >
            {tf}
          </button>
        ))}
      </div>
      <div className="ml-auto flex items-center gap-4">
        <div className="hidden md:flex items-center gap-1 text-xs font-mono text-gray-400">
          <span className="text-gray-500">O:</span><span className="text-white">169.888</span>
          <span className="text-gray-500 ml-1">H:</span><span className="text-[#26a69a]">169.974</span>
          <span className="text-gray-500 ml-1">L:</span><span className="text-[#ef5350]">169.868</span>
          <span className="text-gray-500 ml-1">C:</span><span className="text-white">169.961</span>
        </div>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <Clock className="w-3 h-3" />
          <span className="font-mono">{PAIR_INFO.currentTime}</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-2 h-2 rounded-full bg-[#26a69a] animate-pulse" />
          <span className="text-[#26a69a] text-xs font-semibold">LIVE</span>
        </div>
      </div>
    </div>
  );
}
