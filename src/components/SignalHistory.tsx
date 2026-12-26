import { TrendingUp, TrendingDown, CheckCircle } from 'lucide-react';

interface HistoricalSignal {
  pair: string;
  type: 'BUY' | 'SELL';
  entry: number;
  exit: number;
  pips: number;
  time: string;
  status: 'closed' | 'open';
}

const HISTORY: HistoricalSignal[] = [
  { pair: 'GBPJPY', type: 'BUY', entry: 165.85, exit: 169.60, pips: 375, time: '2014.01.06', status: 'closed' },
  { pair: 'GBPJPY', type: 'SELL', entry: 169.60, exit: 168.62, pips: 98, time: '2014.01.09', status: 'closed' },
  { pair: 'GBPJPY', type: 'BUY', entry: 167.82, exit: 169.81, pips: 199, time: '2014.01.11', status: 'closed' },
  { pair: 'GBPJPY', type: 'SELL', entry: 169.81, exit: 0, pips: 0, time: '2014.01.13', status: 'open' },
  { pair: 'EURUSD', type: 'BUY', entry: 1.3620, exit: 1.3741, pips: 121, time: '2014.01.05', status: 'closed' },
  { pair: 'USDJPY', type: 'SELL', entry: 104.80, exit: 103.55, pips: 125, time: '2014.01.08', status: 'closed' },
  { pair: 'GBPUSD', type: 'BUY', entry: 1.6388, exit: 1.6510, pips: 122, time: '2014.01.10', status: 'closed' },
];

export default function SignalHistory() {
  const totalPips = HISTORY.filter(s => s.status === 'closed').reduce((a, s) => a + s.pips, 0);

  return (
    <div className="border-t border-white/10" style={{ background: 'rgba(5,10,25,0.95)' }}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
        <h2 className="text-white text-sm font-semibold tracking-wide">Signal History</h2>
        <div className="flex items-center gap-4">
          <span className="text-gray-400 text-xs">Total Pips:</span>
          <span className="text-[#ffd700] text-sm font-bold">+{totalPips}</span>
          <span className="text-gray-400 text-xs">Win Rate:</span>
          <span className="text-[#26a69a] text-sm font-bold">100%</span>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs font-mono">
          <thead>
            <tr className="text-gray-500 border-b border-white/5">
              <th className="text-left px-4 py-2">Pair</th>
              <th className="text-left px-4 py-2">Type</th>
              <th className="text-right px-4 py-2">Entry</th>
              <th className="text-right px-4 py-2">Exit</th>
              <th className="text-right px-4 py-2">Pips</th>
              <th className="text-left px-4 py-2">Date</th>
              <th className="text-left px-4 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {HISTORY.map((s, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                <td className="px-4 py-1.5 text-white font-semibold">{s.pair}</td>
                <td className="px-4 py-1.5">
                  <span className={`inline-flex items-center gap-1 font-bold ${
                    s.type === 'BUY' ? 'text-[#26a69a]' : 'text-[#ff6d00]'
                  }`}>
                    {s.type === 'BUY'
                      ? <TrendingUp className="w-3 h-3" />
                      : <TrendingDown className="w-3 h-3" />}
                    {s.type}
                  </span>
                </td>
                <td className="px-4 py-1.5 text-gray-300 text-right">{s.entry.toFixed(3)}</td>
                <td className="px-4 py-1.5 text-gray-300 text-right">
                  {s.status === 'open' ? <span className="text-[#ffd700]">OPEN</span> : s.exit.toFixed(3)}
                </td>
                <td className={`px-4 py-1.5 text-right font-bold ${
                  s.status === 'open' ? 'text-[#ffd700]' : 'text-[#26a69a]'
                }`}>
                  {s.status === 'open' ? 'LIVE' : `+${s.pips}`}
                </td>
                <td className="px-4 py-1.5 text-gray-500">{s.time}</td>
                <td className="px-4 py-1.5">
                  {s.status === 'closed' ? (
                    <span className="inline-flex items-center gap-1 text-[#26a69a]">
                      <CheckCircle className="w-3 h-3" /> Closed
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[#ffd700]">
                      <div className="w-2 h-2 rounded-full bg-[#ffd700] animate-pulse" /> Active
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
