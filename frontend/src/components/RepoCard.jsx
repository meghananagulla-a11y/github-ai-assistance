import React, { useState } from 'react';

export const RepoCard = ({ repo }) => {
  const [showReadme, setShowReadme] = useState(false);

  if (!repo) return null;

  return (
    <div className="w-full max-w-4xl mx-auto mb-8 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
      {/* Header section with Owner Avatar & Title */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-gray-100 dark:border-gray-700">
        <div className="flex items-center gap-4">
          <img
            src={repo.avatar_url || `https://ui-avatars.com/api/?name=${repo.owner}&background=0D8ABC&color=fff`}
            alt={repo.owner}
            className="w-14 h-14 rounded-full border-2 border-blue-500 shadow-sm object-cover"
          />
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl font-bold text-gray-900 dark:text-white hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1.5"
              >
                <span>{repo.owner}</span>
                <span className="text-gray-400 dark:text-gray-500">/</span>
                <span className="text-blue-600 dark:text-blue-400">{repo.name}</span>
                <svg className="w-4 h-4 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 line-clamp-2">
              {repo.description || 'No description provided for this repository.'}
            </p>
          </div>
        </div>

        {/* Primary Language Badge */}
        <div className="shrink-0 self-start sm:self-center">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            {repo.language || 'Multi-language'}
          </span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 my-5 py-2">
        <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700/60">
          <span className="text-xl">⭐</span>
          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Stars</div>
            <div className="text-sm font-bold text-gray-800 dark:text-gray-200">{repo.stars?.toLocaleString() || 0}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700/60">
          <span className="text-xl">🍴</span>
          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Forks</div>
            <div className="text-sm font-bold text-gray-800 dark:text-gray-200">{repo.forks?.toLocaleString() || 0}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700/60">
          <span className="text-xl">🐛</span>
          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Open Issues</div>
            <div className="text-sm font-bold text-gray-800 dark:text-gray-200">{repo.open_issues?.toLocaleString() || 0}</div>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-xl border border-gray-100 dark:border-gray-700/60">
          <span className="text-xl">📅</span>
          <div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Last Updated</div>
            <div className="text-sm font-bold text-gray-800 dark:text-gray-200">{repo.updated_at || 'Recently'}</div>
          </div>
        </div>
      </div>

      {/* Topics */}
      {repo.topics && repo.topics.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1">
          {repo.topics.map((topic) => (
            <span
              key={topic}
              className="px-2.5 py-0.5 rounded-md text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              #{topic}
            </span>
          ))}
        </div>
      )}

      {/* README Drawer Toggle */}
      {repo.readme_preview && (
        <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <button
            type="button"
            onClick={() => setShowReadme(!showReadme)}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>{showReadme ? 'Hide README Preview' : '📖 View Raw README Preview'}</span>
            <svg
              className={`w-3.5 h-3.5 transition-transform ${showReadme ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {showReadme && (
            <div className="mt-3 p-4 bg-gray-900 text-gray-100 rounded-xl text-xs font-mono max-h-60 overflow-y-auto whitespace-pre-wrap border border-gray-700 shadow-inner">
              {repo.readme_preview}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
