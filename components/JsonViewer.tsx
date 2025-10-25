import React, { useState } from 'react';
import type { DecisionResponse } from '../types';
import { ChevronDownIcon } from './Icons';

interface JsonViewerProps {
  data: DecisionResponse;
}

export const JsonViewer: React.FC<JsonViewerProps> = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-[#1c1c22] rounded-lg border border-gray-700/50 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left font-semibold"
      >
        <span>View Raw JSON Output</span>
        <ChevronDownIcon className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="p-4 border-t border-gray-700/50">
          <pre className="text-xs bg-[#0b0b0f] p-3 rounded-md overflow-x-auto text-yellow-300">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};