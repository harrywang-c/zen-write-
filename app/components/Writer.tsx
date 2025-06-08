'use client';

import { useState, useEffect } from 'react';

export default function Writer() {
  const [content, setContent] = useState('');
  const [wordCount, setWordCount] = useState(0);

  useEffect(() => {
    // Load saved content from localStorage
    const savedContent = localStorage.getItem('zenwriter-content');
    if (savedContent) {
      setContent(savedContent);
    }
  }, []);

  useEffect(() => {
    // Update word count
    const words = content.trim().split(/\s+/).filter(Boolean).length;
    setWordCount(words);
  }, [content]);

  const handleSave = () => {
    localStorage.setItem('zenwriter-content', content);
  };

  const handleExport = () => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'zenwriter-export.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="relative">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full h-[70vh] p-6 text-lg leading-relaxed bg-transparent border-none focus:ring-0 focus:outline-none resize-none text-gray-800 dark:text-gray-200 font-light"
        placeholder="Start writing here..."
        autoFocus
      />
      <div className="fixed bottom-8 right-8 flex items-center gap-6">
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {wordCount} words
        </span>
        <button
          onClick={handleSave}
          className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
        >
          Save
        </button>
        <button
          onClick={handleExport}
          className="px-4 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
        >
          Export
        </button>
      </div>
    </div>
  );
} 