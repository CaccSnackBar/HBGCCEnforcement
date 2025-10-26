import React from 'react';
import type { AppealDecision } from '../types';

interface AppealDecisionCardProps {
  assessment: AppealDecision;
}

export const AppealDecisionCard: React.FC<AppealDecisionCardProps> = ({ assessment }) => {
  const isJustified = assessment.is_punishment_justified;

  const justificationStyles = isJustified
    ? 'bg-red-500/10 text-red-300 border-red-500/30'
    : 'bg-green-500/10 text-green-300 border-green-500/30';

  return (
    <div className="bg-[#1c1c22] p-5 rounded-lg border border-gray-800">
      <h2 className="text-lg font-bold text-white mb-4 uppercase tracking-wider">Appeal Assessment</h2>
      
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Punishment Justified</span>
          <span className={`px-3 py-1 text-sm font-bold rounded-full ${justificationStyles}`}>
            {isJustified ? 'Yes' : 'No'}
          </span>
        </div>
         <div className="flex justify-between items-center">
          <span className="text-sm text-gray-400">Confidence</span>
          <span className="font-semibold text-white">{(assessment.confidence * 100).toFixed(0)}%</span>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        <div>
          <h3 className="text-md font-semibold text-gray-300 mb-2">Reasoning:</h3>
          <p className="text-sm bg-[#0A0A0E] p-3 rounded-md border border-gray-700">{assessment.reasoning}</p>
        </div>

        {assessment.cited_rules.length > 0 && (
          <div>
            <h3 className="text-md font-semibold text-gray-300 mb-2">Relevant Rules:</h3>
            <div className="space-y-2">
              {assessment.cited_rules.map(rule => (
                <div key={rule.rule_id} className="text-sm bg-[#0A0A0E] p-3 rounded-md border border-gray-700">
                  <p className="font-bold text-blue-400">{rule.rule_id}: {rule.rule_title}</p>
                  <p className="mt-1 text-gray-300">{rule.explanation}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
           <h3 className="text-md font-semibold text-gray-300 mb-2">Recommendation:</h3>
          <p className="text-sm bg-[#0A0A0E] p-3 rounded-md border-l-4 border-blue-500 text-gray-200">{assessment.recommendation_for_player}</p>
        </div>

      </div>
    </div>
  );
};
