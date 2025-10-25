import React, { useState, useCallback } from 'react';
import { FileUpload } from './components/FileUpload';
import { DecisionCard } from './components/DecisionCard';
import { EvidenceCard } from './components/EvidenceCard';
import { ActionButtons } from './components/ActionButtons';
import { JsonViewer } from './components/JsonViewer';
import { analyzeEvidence } from './services/geminiService';
import type { DecisionResponse } from './types';
import { LogoIcon, SparklesIcon, AlertIcon, LoadingSpinner } from './components/Icons';

const App: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const [context, setContext] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<DecisionResponse | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (files.length === 0 && !context.trim()) {
      setError('Please upload at least one screenshot or provide context.');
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
    <div className="min-h-screen bg-[#0b0b0f] text-gray-200 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <LogoIcon className="h-8 w-8 text-[#d4af37]" />
            <h1 className="text-2xl font-bold tracking-tight text-white">HBGCC Enforcement Hub</h1>
          </div>
          {result && (
            <button
              onClick={resetState}
              className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 rounded-md hover:bg-gray-700 transition-colors"
            >
              New Case
            </button>
          )}
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Input */}
          <div className="flex flex-col gap-6">
            <FileUpload files={files} setFiles={setFiles} disabled={loading} />
            
            <div className="bg-[#1c1c22] p-4 rounded-lg border border-gray-700/50">
              <label htmlFor="context" className="block text-sm font-medium text-gray-300 mb-2">
                Context / Player Names / Prior Warnings
              </label>
              <textarea
                id="context"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                disabled={loading}
                placeholder="e.g., User 'PlayerX' has a history of toxicity. This is their 3rd warning this month."
                className="w-full h-32 bg-[#0b0b0f] border border-gray-600 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-[#d4af37] focus:border-[#d4af37] transition"
              />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading || (files.length === 0 && !context.trim())}
              className="flex items-center justify-center w-full bg-[#d4af37] text-black font-bold py-3 px-4 rounded-md hover:bg-yellow-500 transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <>
                  <LoadingSpinner className="h-5 w-5 mr-2" />
                  Analyzing...
                </>
              ) : (
                <>
                  <SparklesIcon className="h-5 w-5 mr-2 text-yellow-800 group-hover:scale-110 transition-transform" />
                  Analyze Evidence
                </>
              )}
            </button>
          </div>

          {/* Right Column: Output */}
          <div className="flex flex-col gap-6">
            {loading && (
              <div className="flex flex-col items-center justify-center h-full bg-[#1c1c22] p-6 rounded-lg border border-gray-700/50">
                <LoadingSpinner className="h-12 w-12 text-[#d4af37]" />
                <p className="mt-4 text-lg font-semibold">Analyzing evidence...</p>
                <p className="text-gray-400 text-sm">Gemini is reviewing the case. This may take a moment.</p>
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
                <p className="text-lg font-medium text-gray-400">Your analysis results will appear here.</p>
                <p className="text-sm text-gray-500">Upload screenshots and provide context to get started.</p>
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

export default App;