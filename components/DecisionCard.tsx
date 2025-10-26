import React from 'react';
import type { OverallDecision } from '../types';
import { AlertIcon } from './Icons';

interface DecisionCardProps {
  overall: OverallDecision;
}

const getSeverityStyles = (severity: OverallDecision['primary_severity']) => {
  switch (severity) {
    case 'Minor':
      return 'bg-yellow-400/10 text-yellow-300 border-yellow-400/30';
    case 'Medium':
      return 'bg-orange-400/10 text-orange-300 border-orange-400/30';
    case 'Severe':
      return 'bg-red-500/10 text-red-300 border-red-500/30';
    default:
      return 'bg-gray-400/10 text-gray-300 border-gray-400/30';
  }
};

const formatDuration = (minutes: number) => {
    if (minutes === 0) return 'Permanent / Not Applicable';
    if (minutes < 60) return `${minutes} minute(s)`;
    if (minutes < 1440) return `${Math.round(minutes / 60)} hour(s)`;
    return `${Math.round(minutes / 1440)} day(s)`;
}

export const DecisionCard: React.FC<DecisionCardProps> = ({ overall }) => {
  const severityStyles = getSeverityStyles(overall.primary_severity);
  
  return (
    <div className="bg-[#1c1c22] p-5 rounded-lg border border-gray-800">
      <h2 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Judgment</h2>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Threat Level</span>
          <span className={`px-3 py-1 text-sm font-bold rounded-full ${severityStyles}`}>
            {overall.primary_severity}
          </span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Directive</span>
          <span className="font-semibold text-white">{overall.recommended_action}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Duration</span>
          <span className="font-semibold text-white">{formatDuration(overall.recommended_duration_minutes)}</span>
        </div>
      </div>

      {overall.needs_human_review && (
        <div className="mt-5 p-3 rounded-md bg-yellow-900/20 border border-yellow-500/50 flex items-start gap-3">
          <AlertIcon className="h-5 w-5 text-yellow-400 mt-0.5 flex-shrink-0" />
          <div>
            <h4 className="font-bold text-yellow-300">Manual Override Required</h4>
            <p className="text-sm text-yellow-400">Analysis inconclusive. This case requires direct review by command.</p>
          </div>
        </div>
      )}
    </div>
  );
};
