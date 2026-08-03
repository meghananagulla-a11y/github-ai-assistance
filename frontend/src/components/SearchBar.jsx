import React, { useState } from 'react';

export const SearchBar = ({ onSearch, isLoading }) => {
  const [url, setUrl] = useState('');
  const [validationError, setValidationError] = useState('');

  const sampleRepos = [
    { label: 'fastapi/fastapi', url: 'https://github.com/fastapi/fastapi' },
    { label: 'facebook/react', url: 'https://github.com/facebook/react' },
    { label: 'pallets/flask', url: 'https://github.com/pallets/flask' }
  ];

  const validateUrl = (inputUrl) => {
    if (!inputUrl.trim()) {
      setValidationError('Please enter a GitHub repository URL');
      return false;
    }
    const githubRegex = /^(?:https?:\/\/)?(?:www\.)?github\.com\/[^\/]+\/[^\/]+/i;
    if (!githubRegex.test(inputUrl.trim())) {
      setValidationError('URL must match format: https://github.com/owner/repository');
      return false;
    }
    setValidationError('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateUrl(url)) {
      onSearch(url.trim());
    }
  };

  const handleSelectSample = (sampleUrl) => {
    setUrl(sampleUrl);
    setValidationError('');
    onSearch(sampleUrl);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-6">
      <form onSubmit={handleSubmit} className="relative flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
          </div>
          <input
            type="text"
            value={url}
            onChange={(e) => {
              setUrl(e.target.value);
              if (validationError) setValidationError('');
            }}
            placeholder="Paste GitHub Repository URL (e.g. https://github.com/fastapi/fastapi)..."
            className={`w-full pl-12 pr-10 py-3.5 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 shadow-sm ${
              validationError 
                ? 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-900 dark:text-red-200 focus:ring-red-500' 
                : 'border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 focus:ring-blue-500'
            }`}
            disabled={isLoading}
          />
          {url && (
            <button
              type="button"
              onClick={() => { setUrl(''); setValidationError(''); }}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              ✕
            </button>
          )}
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-w-[160px]"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>Analyzing...</span>
            </>
          ) : (
            <>
              <span>✨ Generate Summary</span>
            </>
          )}
        </button>
      </form>

      {validationError && (
        <p className="mt-2 text-xs text-red-500 font-medium pl-1 flex items-center gap-1">
          ⚠️ {validationError}
        </p>
      )}

      {/* Preset Quick Badges */}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-gray-500 dark:text-gray-400 pl-1">
        <span className="font-semibold">Try sample repository:</span>
        {sampleRepos.map((sample) => (
          <button
            key={sample.label}
            type="button"
            onClick={() => handleSelectSample(sample.url)}
            disabled={isLoading}
            className="px-2.5 py-1 bg-gray-100 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 rounded-md border border-gray-200 dark:border-gray-700 transition-colors"
          >
            {sample.label}
          </button>
        ))}
      </div>
    </div>
  );
};
