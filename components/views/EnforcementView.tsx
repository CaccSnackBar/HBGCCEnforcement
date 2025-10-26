import React, { useState, useCallback } from 'react';
import { FileUpload } from '../FileUpload';
import { DecisionCard } from '../DecisionCard';
import { EvidenceCard } from '../EvidenceCard';
import { ActionButtons } from '../ActionButtons';
import { JsonViewer } from '../JsonViewer';
import { analyzeEvidence } from '../../services/geminiService';
import type { DecisionResponse } from '../../types';
import { ShieldIcon, LightsaberIcon, AlertIcon, LoadingSpinner, ResetIcon } from '../Icons';

interface EnforcementViewProps {
  onReset: () => void;
}

export const EnforcementView: React.FC<EnforcementViewProps> = ({ onReset }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [context, setContext] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DecisionResponse | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (files.length === 0 && !context.trim()) {
      setError('Upload evidence or provide an intel briefing to proceed.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await analyzeEvidence(files, context);
      setResult(response);
    } catch (e) {
      console.error(e);
      setError(e instanceof Error ? e.message : 'An unknown error occurred.');
    } finally {
      setLoading(false);
    }
  }, [files, context]);

  const resetState = () => {
    setFiles([]);
    setContext('');
    setResult(null);
    setError(null);
    setLoading(false);
  };

  return (
    <div className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <ShieldIcon className="h-8 w-8 text-red-400" />
            <h1 className="text-2xl font-bold tracking-wider text-white uppercase">Enforcement Protocol</h1>
          </div>
          <div className="flex items-center gap-4">
             {result && (
              <button
                onClick={resetState}
                className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 rounded-md hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <ResetIcon className="h-4 w-4" />
                New Case
              </button>
            )}
            <button
              onClick={onReset}
              className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-900/50 border border-gray-700 rounded-md hover:bg-gray-800 transition-colors"
            >
              Back to Menu
            </button>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col gap-6">
            <FileUpload files={files} setFiles={setFiles} disabled={loading} accentColor="red" />
            
            <div className="bg-[#1c1c22] p-4 rounded-lg border border-gray-800">
              <label htmlFor="context" className="block text-sm font-medium text-gray-300 mb-2 uppercase tracking-wide">
                Intel Briefing / Targets / Priors
              </label>
              <textarea
                id="context"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                disabled={loading}
                placeholder="e.g., Target 'PlayerX' has a history of sedition. This is their 3rd violation this cycle."
                className="w-full h-32 bg-[#0A0A0E] border border-gray-700 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-red-500 focus:border-red-500 transition"
              />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading || (files.length === 0 && !context.trim())}
              className="flex items-center justify-center w-full bg-red-600 text-white font-bold py-3 px-4 rounded-md hover:bg-red-500 transition-all duration-300 disabled:bg-gray-700 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <>
                  <LoadingSpinner className="h-5 w-5 mr-2" />
                  ANALYZING...
                </>
              ) : (
                <>
                  <LightsaberIcon className="h-5 w-5 mr-2 text-red-200 group-hover:scale-110 transition-transform" />
                  EXECUTE ANALYSIS
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {loading && (
              <div className="flex flex-col items-center justify-center h-full bg-[#1c1c22] p-6 rounded-lg border border-gray-800">
                <LoadingSpinner className="h-12 w-12 text-red-500" />
                <p className="mt-4 text-lg font-semibold uppercase">Analyzing Intel</p>
                <p className="text-gray-400 text-sm">Stand by. Cross-referencing violations with Imperial code.</p>
              </div>
            )}
            
            {error && (
              <div className="bg-red-900/20 border border-red-500/50 text-red-300 p-4 rounded-lg flex items-start gap-3">
                <AlertIcon className="h-6 w-6 mt-0.5 text-red-400" />
                <div>
                  <h3 className="font-bold">Analysis Failed</h3>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center justify-center h-full bg-[#1c1c22]/50 border-2 border-dashed border-gray-700 rounded-lg p-6 text-center">
                <p className="text-lg font-medium text-gray-400">Awaiting new case data.</p>
                <p className="text-sm text-gray-500">Upload evidence and provide briefing to begin.</p>
              </div>
            )}

            {result && (
              <>
                <DecisionCard overall={result.overall} />
                <EvidenceCard summary={result.evidence_summary} matches={result.matches} />
                <ActionButtons matches={result.matches} />
                <JsonViewer data={result} />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
