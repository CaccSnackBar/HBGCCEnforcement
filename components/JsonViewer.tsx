import React, { useState } from 'react';
import type { DecisionResponse, AppealResponse } from '../types';
import { ChevronDownIcon } from './Icons';

interface JsonViewerProps {
  data: DecisionResponse | AppealResponse;
}

export const JsonViewer: React.FC<JsonViewerProps> = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="bg-[#1c1c22] rounded-lg border border-gray-800 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-4 text-left"
      >
        <span className="font-semibold uppercase tracking-wider">View Raw Data</span>
        <ChevronDownIcon className={`h-5 w-5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="p-4 border-t border-gray-800">
          <pre className="text-xs bg-[#0A0A0E] p-3 rounded-md overflow-x-auto text-yellow-300">
            {JSON.stringify(data, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};
