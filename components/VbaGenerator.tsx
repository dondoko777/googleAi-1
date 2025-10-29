
import React, { useState, useCallback } from 'react';
import { generateVba } from '../services/geminiService';
import type { VbaGenerationResult } from '../types';
import CodeBlock from './CodeBlock';
import ExcelSample from './ExcelSample';
import Loader from './Loader';
import { SparklesIcon, AlertTriangleIcon } from './Icons';

const VbaGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [result, setResult] = useState<VbaGenerationResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isLoading) return;

    setIsLoading(true);
    setResult(null);
    setError(null);

    try {
      const generatedResult = await generateVba(prompt);
      setResult(generatedResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
        <form onSubmit={handleSubmit}>
          <label htmlFor="prompt-input" className="block text-lg font-semibold text-gray-700 mb-2">
            行いたいことを入力してください
          </label>
          <p className="text-sm text-gray-500 mb-4">
            例: 「ExcelでB列が空の場合、その行を削除する」「選択したテキストを太字にする」
          </p>
          <div className="relative">
            <textarea
              id="prompt-input"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="ここにVBAで行いたい処理を具体的に記述します..."
              className="w-full h-32 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-shadow resize-y"
              disabled={isLoading}
            />
          </div>
          <div className="mt-4 flex justify-end">
            <button
              type="submit"
              disabled={isLoading || !prompt.trim()}
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-teal-600 hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? (
                <>
                  <Loader className="w-5 h-5 mr-3 -ml-1" />
                  生成中...
                </>
              ) : (
                <>
                  <SparklesIcon className="w-5 h-5 mr-2 -ml-1" />
                  コードを生成
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <div className="mt-8">
        {isLoading && (
          <div className="flex flex-col items-center justify-center text-gray-600 p-8 bg-white rounded-xl shadow-md border border-gray-200">
             <Loader className="w-12 h-12 mb-4" />
             <p className="text-lg font-medium">AIがVBAコードを生成中です...</p>
             <p className="text-sm text-gray-500">少々お待ちください。</p>
          </div>
        )}
        {error && (
            <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md shadow-sm" role="alert">
                <div className="flex">
                    <div className="py-1">
                        <AlertTriangleIcon className="h-6 w-6 text-red-400 mr-3" />
                    </div>
                    <div>
                        <p className="font-bold text-red-800">エラーが発生しました</p>
                        <p className="text-sm text-red-700">{error}</p>
                    </div>
                </div>
            </div>
        )}
        {result && (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">実行サンプル</h2>
              <ExcelSample title={result.sampleTitle} data={result.sampleData} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">VBAコード</h2>
              <CodeBlock code={result.vbaCode} />
            </div>
          </div>
        )}
        {!isLoading && !result && !error && (
            <div className="text-center p-10 bg-gray-100/50 border-2 border-dashed border-gray-300 rounded-xl">
                <div className="mx-auto h-12 w-12 text-gray-400">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m9 17.25 2.25-2.25a.75.75 0 0 0 0-1.06l-2.25-2.25m6 4.5 2.25-2.25a.75.75 0 0 0 0-1.06l-2.25-2.25M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
                    </svg>
                </div>
                <h3 className="mt-2 text-xl font-medium text-gray-900">結果はここに表示されます</h3>
                <p className="mt-1 text-base text-gray-500">
                    上記フォームにやりたいことを入力して、「コードを生成」ボタンを押してください。
                </p>
            </div>
        )}
      </div>
    </div>
  );
};

export default VbaGenerator;
