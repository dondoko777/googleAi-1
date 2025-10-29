
import React, { useState } from 'react';
import { ClipboardIcon, CheckIcon } from './Icons';

interface CodeBlockProps {
  code: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ code }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl shadow-lg relative group">
      <div className="p-4 overflow-x-auto">
        <pre><code className="text-white text-sm font-mono whitespace-pre-wrap break-words">{code}</code></pre>
      </div>
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 p-2 bg-gray-700 text-gray-300 rounded-md hover:bg-gray-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-teal-500 opacity-50 group-hover:opacity-100 transition-opacity"
        aria-label="Copy code to clipboard"
      >
        {isCopied ? (
          <CheckIcon className="w-5 h-5 text-green-400" />
        ) : (
          <ClipboardIcon className="w-5 h-5" />
        )}
      </button>
    </div>
  );
};

export default CodeBlock;
