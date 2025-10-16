import React, { useState, useEffect } from 'react';

interface OutputDisplayProps {
  text: string;
  isLoading: boolean;
}

const ClipboardIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a2.25 2.25 0 01-2.25 2.25H9.75A2.25 2.25 0 017.5 4.5v0a2.25 2.25 0 012.25-2.25h3.879a2.25 2.25 0 012.121.75l2.121 2.121A2.25 2.25 0 0116.5 10.5v2.25a2.25 2.25 0 01-2.25 2.25H9.75a2.25 2.25 0 01-2.25-2.25V10.5a2.25 2.25 0 012.25-2.25h3.379c.63 0 1.2-.24 1.621-.658l2.121-2.121z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 1.5v4.5m0 0A2.25 2.25 0 019.75 3.75h-3.379a2.25 2.25 0 00-2.121.75l-2.121 2.121A2.25 2.25 0 003.75 10.5v2.25a2.25 2.25 0 002.25 2.25h6.75a2.25 2.25 0 002.25-2.25V10.5a2.25 2.25 0 00-.75-1.621z" />
  </svg>
);

const CheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
);

const OutputDisplay: React.FC<OutputDisplayProps> = ({ text, isLoading }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (copied) {
      const timer = setTimeout(() => setCopied(false), 2000);
      return () => clearTimeout(timer);
    }
  }, [copied]);

  const handleCopy = () => {
    if (text && !isLoading) {
      navigator.clipboard.writeText(text);
      setCopied(true);
    }
  };

  return (
    <div className="flex flex-col space-y-2 h-full">
      <label htmlFor="output-text" className="text-sm font-medium text-neutral-400">
        Rewritten Text
      </label>
      <div className="relative h-full">
        <div
          id="output-text"
          className="w-full h-full p-4 bg-[#1c1c1e] border border-neutral-800 rounded-xl overflow-y-auto whitespace-pre-wrap transition text-neutral-100"
        >
          {isLoading ? (
            <div className="flex items-center justify-center h-full text-neutral-500">
              <span className="italic">Rewriting in progress...</span>
            </div>
          ) : text ? (
            text
          ) : (
            <div className="flex items-center justify-center h-full text-neutral-600">
              <span className="italic">Your rewritten text will appear here.</span>
            </div>
          )}
        </div>
        <button
          onClick={handleCopy}
          disabled={!text || isLoading}
          className="absolute top-3 right-3 p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 disabled:bg-neutral-900 disabled:text-neutral-600 disabled:cursor-not-allowed transition text-neutral-300"
          aria-label="Copy to clipboard"
        >
          {copied ? <CheckIcon className="w-5 h-5 text-green-400" /> : <ClipboardIcon className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};

export default OutputDisplay;