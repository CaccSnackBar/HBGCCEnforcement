import React, { useState } from 'react';
import type { Match } from '../types';
import { CopyIcon, CheckIcon } from './Icons';

interface ActionButtonsProps {
  matches: Match[];
}

type CopyState = 'idle' | 'copied';

export const ActionButtons: React.FC<ActionButtonsProps> = ({ matches }) => {
  const [copyStatePublic, setCopyStatePublic] = useState<CopyState>('idle');
  const [copyStateDM, setCopyStateDM] = useState<CopyState>('idle');
  const [copyStateLog, setCopyStateLog] = useState<CopyState>('idle');

  const getCombinedMessage = (type: 'public' | 'dm' | 'mod_log') => {
    if (!matches || matches.length === 0) return "No message generated.";
    return matches.map(m => m.messages[type]).join('\n\n');
  };

  const handleCopy = (text: string, setCopyState: React.Dispatch<React.SetStateAction<CopyState>>) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopyState('copied');
      setTimeout(() => setCopyState('idle'), 2000);
    });
  };

  return (
    <div className="bg-[#1c1c22] p-5 rounded-lg border border-gray-800">
      <h2 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Copy Comms</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          onClick={() => handleCopy(getCombinedMessage('public'), setCopyStatePublic)}
          className="flex items-center justify-center w-full bg-gray-700 text-white font-medium py-2.5 px-4 rounded-md hover:bg-gray-600 transition-colors"
        >
          {copyStatePublic === 'copied' ? <CheckIcon className="h-5 w-5 mr-2 text-green-400" /> : <CopyIcon className="h-5 w-5 mr-2" />}
          Public Comms
        </button>
        <button
          onClick={() => handleCopy(getCombinedMessage('dm'), setCopyStateDM)}
          className="flex items-center justify-center w-full bg-gray-700 text-white font-medium py-2.5 px-4 rounded-md hover:bg-gray-600 transition-colors"
        >
          {copyStateDM === 'copied' ? <CheckIcon className="h-5 w-5 mr-2 text-green-400" /> : <CopyIcon className="h-5 w-5 mr-2" />}
          Direct Comms
        </button>
        <button
          onClick={() => handleCopy(getCombinedMessage('mod_log'), setCopyStateLog)}
          className="flex items-center justify-center w-full bg-gray-700 text-white font-medium py-2.5 px-4 rounded-md hover:bg-gray-600 transition-colors"
        >
          {copyStateLog === 'copied' ? <CheckIcon className="h-5 w-5 mr-2 text-green-400" /> : <CopyIcon className="h-5 w-5 mr-2" />}
          Log Entry
        </button>
      </div>
    </div>
  );
};
