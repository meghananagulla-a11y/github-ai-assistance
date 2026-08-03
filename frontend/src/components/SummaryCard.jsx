import React, { useState } from 'react';

export const SummaryCard = ({ summary, repoName }) => {
  const [copied, setCopied] = useState(false);

  if (!summary) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const filename = `${repoName || 'repository'}_summary.md`;
    const blob = new Blob([summary], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Convert basic markdown to formatted HTML elements safely
  const renderMarkdown = (text) => {
    if (!text) return null;

    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // H1 Header
      if (line.startsWith('# ')) {
        return (
          <h1 key={idx} className="text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white mt-6 mb-4 pb-2 border-b border-gray-200 dark:border-gray-700 flex items-center gap-2">
            {line.replace('# ', '')}
          </h1>
        );
      }
      // H2 Header
      if (line.startsWith('## ')) {
        return (
          <h2 key={idx} className="text-lg sm:text-xl font-bold text-blue-600 dark:text-blue-400 mt-6 mb-3 flex items-center gap-2">
            {line.replace('## ', '')}
          </h2>
        );
      }
      // H3 Header
      if (line.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-base font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-2">
            {line.replace('### ', '')}
          </h3>
        );
      }
      // Bullet list items
      if (line.startsWith('- ') || line.startsWith('* ')) {
        const itemText = line.substring(2);
        return (
          <li key={idx} className="ml-5 list-disc text-sm text-gray-700 dark:text-gray-300 my-1 leading-relaxed">
            <span dangerouslySetInnerHTML={{ 
              __html: itemText
                .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900 dark:text-white">$1</strong>')
                .replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded text-xs font-mono">$1</code>')
                .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener" class="text-blue-600 dark:text-blue-400 hover:underline">$1</a>')
            }} />
          </li>
        );
      }
      // Code blocks snippet
      if (line.startsWith('```')) {
        return <div key={idx} className="my-2 border-t border-gray-700"></div>;
      }
      // Empty line spacing
      if (!line.trim()) {
        return <div key={idx} className="h-2"></div>;
      }

      // Regular paragraph text
      return (
        <p key={idx} className="text-sm text-gray-700 dark:text-gray-300 my-2 leading-relaxed">
          <span dangerouslySetInnerHTML={{
            __html: line
              .replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-gray-900 dark:text-white">$1</strong>')
              .replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 text-blue-600 dark:text-blue-400 rounded text-xs font-mono">$1</code>')
              .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" target="_blank" rel="noopener" class="text-blue-600 dark:text-blue-400 hover:underline">$1</a>')
          }} />
        </p>
      );
    });
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 sm:p-8 shadow-md">
      {/* Action Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🤖</span>
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">AI-Generated Repository Summary</h2>
            <p className="text-xs text-gray-500 dark:text-gray-400">Powered by Groq API (Llama 3.3 70B)</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="px-3.5 py-2 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-800 dark:text-gray-200 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5"
          >
            {copied ? (
              <>
                <span className="text-green-500">✓</span>
                <span className="text-green-600 dark:text-green-400">Copied!</span>
              </>
            ) : (
              <>
                <span>📋</span>
                <span>Copy Summary</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="px-3.5 py-2 bg-blue-50 dark:bg-blue-900/30 hover:bg-blue-100 dark:hover:bg-blue-900/60 text-blue-600 dark:text-blue-400 text-xs font-semibold rounded-lg transition-colors border border-blue-200 dark:border-blue-800 flex items-center gap-1.5"
          >
            <span>📥</span>
            <span>Download .md</span>
          </button>
        </div>
      </div>

      {/* Markdown Output Container */}
      <div className="prose dark:prose-invert max-w-none text-left">
        {renderMarkdown(summary)}
      </div>
    </div>
  );
};
