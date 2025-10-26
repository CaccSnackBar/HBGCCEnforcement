import React, { useState } from 'react';
import { EnforcementView } from './components/views/EnforcementView';
import { AppealView } from './components/views/AppealView';
import { CommandIcon, ShieldIcon, RebelIcon } from './components/Icons';

type AppMode = 'enforcement' | 'appeal';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode | null>(null);

  const ModeSelector = () => (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <header className="flex flex-col items-center gap-4 mb-12 text-center">
        <CommandIcon className="h-16 w-16 text-gray-400" />
        <h1 className="text-4xl font-bold tracking-wider text-white uppercase">HBGCC Command Center</h1>
        <p className="max-w-xl text-gray-400">
          Select your operational protocol. Access restricted to authorized personnel. Transmissions are monitored.
        </p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl">
        <button
          onClick={() => setMode('enforcement')}
          className="group flex flex-col items-center p-8 bg-[#1c1c22] border border-red-900/50 rounded-lg hover:bg-red-500/10 hover:border-red-500 transition-all duration-300"
        >
          <ShieldIcon className="h-12 w-12 mb-4 text-red-400 group-hover:text-red-300 transition-colors" />
          <h2 className="text-xl font-bold uppercase text-white">Enforcement Protocol</h2>
          <p className="text-sm text-gray-400 mt-1">For Staff: Analyze evidence & issue judgments.</p>
        </button>
        <button
          onClick={() => setMode('appeal')}
          className="group flex flex-col items-center p-8 bg-[#1c1c22] border border-blue-900/50 rounded-lg hover:bg-blue-500/10 hover:border-blue-500 transition-all duration-300"
        >
          <RebelIcon className="h-12 w-12 mb-4 text-blue-400 group-hover:text-blue-300 transition-colors" />
          <h2 className="text-xl font-bold uppercase text-white">Appeal Transmission</h2>
          <p className="text-sm text-gray-400 mt-1">For Players: Submit a case for review.</p>
        </button>
      </div>
    </div>
  );

  const resetMode = () => setMode(null);

  return (
    <div className="min-h-screen bg-[#0A0A0E] text-gray-200">
      {!mode && <ModeSelector />}
      {mode === 'enforcement' && <EnforcementView onReset={resetMode} />}
      {mode === 'appeal' && <AppealView onReset={resetMode} />}
    </div>
  );
};

export default App;
