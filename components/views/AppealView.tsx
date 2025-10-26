import React, { useState, useCallback } from 'react';
import { FileUpload } from '../FileUpload';
import { JsonViewer } from '../JsonViewer';
import { AppealDecisionCard } from '../AppealDecisionCard';
import { analyzeAppeal } from '../../services/geminiService';
import type { AppealResponse } from '../../types';
import { RebelIcon, LightsaberIcon, AlertIcon, LoadingSpinner, ResetIcon } from '../Icons';

interface AppealViewProps {
  onReset: () => void;
}

export const AppealView: React.FC<AppealViewProps> = ({ onReset }) => {
  const [files, setFiles] = useState<File[]>([]);
  const [context, setContext] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AppealResponse | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (files.length === 0 && !context.trim()) {
      setError('Please upload evidence or explain your situation to submit an appeal.');
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await analyzeAppeal(files, context);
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
            <RebelIcon className="h-8 w-8 text-blue-400" />
            <h1 className="text-2xl font-bold tracking-wider text-white uppercase">Appeal Transmission</h1>
          </div>
           <div className="flex items-center gap-4">
             {result && (
              <button
                onClick={resetState}
                className="px-4 py-2 text-sm font-medium text-gray-300 bg-gray-800 rounded-md hover:bg-gray-700 transition-colors flex items-center gap-2"
              >
                <ResetIcon className="h-4 w-4" />
                New Appeal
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
            <FileUpload files={files} setFiles={setFiles} disabled={loading} accentColor="blue" />
            
            <div className="bg-[#1c1c22] p-4 rounded-lg border border-gray-800">
              <label htmlFor="context" className="block text-sm font-medium text-gray-300 mb-2 uppercase tracking-wide">
                Explain your appeal
              </label>
              <textarea
                id="context"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                disabled={loading}
                placeholder="e.g., I was muted for 1 hour for 'spam'. Here are screenshots of the conversation. I believe this was a misunderstanding because..."
                className="w-full h-32 bg-[#0A0A0E] border border-gray-700 rounded-md p-3 text-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
              />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={loading || (files.length === 0 && !context.trim())}
              className="flex items-center justify-center w-full bg-blue-600 text-white font-bold py-3 px-4 rounded-md hover:bg-blue-500 transition-all duration-300 disabled:bg-gray-700 disabled:cursor-not-allowed group"
            >
              {loading ? (
                <>
                  <LoadingSpinner className="h-5 w-5 mr-2" />
                  TRANSMITTING...
                </>
              ) : (
                <>
                  <LightsaberIcon className="h-5 w-5 mr-2 text-blue-200 group-hover:scale-110 transition-transform" />
                  SUBMIT FOR REVIEW
                </>
              )}
            </button>
          </div>

          <div className="flex flex-col gap-6">
            {loading && (
              <div className="flex flex-col items-center justify-center h-full bg-[#1c1c22] p-6 rounded-lg border border-gray-800">
                <LoadingSpinner className="h-12 w-12 text-blue-500" />
                <p className="mt-4 text-lg font-semibold uppercase">Analyzing Transmission</p>
                <p className="text-gray-400 text-sm">Our astromech is reviewing your case against the rules.</p>
              </div>
            )}
            
            {error && (
              <div className="bg-red-900/20 border border-red-500/50 text-red-300 p-4 rounded-lg flex items-start gap-3">
                <AlertIcon className="h-6 w-6 mt-0.5 text-red-400" />
                <div>
                  <h3 className="font-bold">Transmission Failed</h3>
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}

            {!loading && !result && !error && (
              <div className="flex flex-col items-center justify-center h-full bg-[#1c1c22]/50 border-2 border-dashed border-gray-700 rounded-lg p-6 text-center">
                <p className="text-lg font-medium text-gray-400">Awaiting your appeal.</p>
                <p className="text-sm text-gray-500">Upload evidence and provide your explanation to begin.</p>
              </div>
            )}

            {result && (
              <>
                <AppealDecisionCard assessment={result.appeal_assessment} />
                <JsonViewer data={result} />
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};
