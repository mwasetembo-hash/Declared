import { useState } from 'react';
import ChartHeader from './components/ChartHeader';
import CandlestickChart from './components/CandlestickChart';
import TrendPanel from './components/TrendPanel';
import SignalHistory from './components/SignalHistory';

export default function App() {
  const [activePair, setActivePair] = useState('GBPJPY');
  const [activeTimeframe, setActiveTimeframe] = useState('H1');

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ background: '#060a14', color: 'white', fontFamily: 'Arial, sans-serif' }}
    >
      <ChartHeader
        activePair={activePair}
        activeTimeframe={activeTimeframe}
        onPairChange={setActivePair}
        onTimeframeChange={setActiveTimeframe}
      />

      <div className="flex-1 flex flex-col">
        <div
          className="relative flex-1 overflow-hidden"
          style={{
            background: 'linear-gradient(180deg, #080c1a 0%, #060a14 100%)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            minHeight: 460,
          }}
        >
          <TrendPanel />
          <div className="w-full h-full overflow-x-auto">
            <CandlestickChart />
          </div>
        </div>

        <SignalHistory />
      </div>

      <div
        className="px-4 py-2 flex items-center justify-between text-xs text-gray-600"
        style={{ background: 'rgba(5,10,25,0.98)', borderTop: '1px solid rgba(255,255,255,0.06)' }}
      >
        <span>Massive Forex Profit &mdash; Real-Time Signal Indicator</span>
        <span className="font-mono">MT4 Compatible &bull; GBPJPY H1</span>
      </div>
    </div>
  );
}
