import React from 'react';
import type { Match } from '../types';

interface EvidenceCardProps {
  summary: string;
  matches: Match[];
}

export const EvidenceCard: React.FC<EvidenceCardProps> = ({ summary, matches }) => {
  return (
    <div className="bg-[#1c1c22] p-5 rounded-lg border border-gray-800">
      <h2 className="text-lg font-bold text-white mb-3 uppercase tracking-wider">Intel Summary</h2>
      <p className="text-sm text-gray-300 mb-6 border-l-2 border-red-500/80 pl-3">{summary}</p>
      
      <h3 className="text-md font-bold text-white mb-3 uppercase tracking-wider">Violations Log</h3>
      <div className="space-y-4">
        {matches.length > 0 ? (
          matches.map((match, index) => (
            <div key={index} className="bg-[#0A0A0E]/50 p-3 rounded-md border border-gray-700">
                <p className="text-sm font-semibold text-red-400 mb-2">
                    Infraction {match.rule_id}: {match.rule_title}
                </p>
                {match.evidence_spans.map((span, spanIndex) => (
                    <blockquote key={spanIndex} className="text-sm text-gray-300 border-l-2 border-gray-500 pl-3 mb-1">
                        "{span.quote}"
                    </blockquote>
                ))}
            </div>
          ))
        ) : (
          <p className="text-sm text-gray-500">No specific violations logged. Human review is advised.</p>
        )}
      </div>
    </div>
  );
};
