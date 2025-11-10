'use client';

import { Sparkles, Trash2, CheckCircle } from 'lucide-react';
import { cleanupSuggestions, formatFileSize } from '@/lib/mockData';

export default function MobileCleanup() {
  const totalSavings = cleanupSuggestions.reduce((acc, s) => acc + s.potentialSavings, 0);

  const priorityColors = {
    high: 'from-red-500 to-orange-500',
    medium: 'from-orange-500 to-yellow-500',
    low: 'from-green-500 to-blue-500',
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Smart Clean-up</h2>

      {/* Summary Card */}
      <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl p-6 mb-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <Sparkles size={24} />
          </div>
          <div>
            <h3 className="font-bold text-lg">Free Up Space</h3>
            <p className="text-sm text-white/80">AI-powered suggestions</p>
          </div>
        </div>
        <div className="bg-white/20 rounded-2xl p-4">
          <p className="text-sm text-white/80 mb-1">Potential Savings</p>
          <p className="text-3xl font-bold">{formatFileSize(totalSavings)}</p>
          <p className="text-sm text-white/80 mt-2">{cleanupSuggestions.length} suggestions available</p>
        </div>
      </div>

      {/* Cleanup Suggestions */}
      <div className="space-y-4">
        {cleanupSuggestions.map((suggestion) => (
          <div key={suggestion.id} className="bg-white rounded-3xl p-6 shadow-lg">
            <div className="flex items-start gap-4 mb-4">
              <div
                className={`w-14 h-14 bg-gradient-to-br ${priorityColors[suggestion.priority]} rounded-2xl flex items-center justify-center flex-shrink-0`}
              >
                <Trash2 size={24} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-bold text-gray-900">{suggestion.title}</h3>
                  <span
                    className={`text-xs px-2 py-1 rounded-full ${
                      suggestion.priority === 'high'
                        ? 'bg-red-100 text-red-600'
                        : suggestion.priority === 'medium'
                        ? 'bg-orange-100 text-orange-600'
                        : 'bg-green-100 text-green-600'
                    }`}
                  >
                    {suggestion.priority}
                  </span>
                </div>
                <p className="text-sm text-gray-600 mb-2">{suggestion.description}</p>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-gray-500">{suggestion.files.length} files</span>
                  <span className="text-primary-600 font-semibold">
                    Save {formatFileSize(suggestion.potentialSavings)}
                  </span>
                </div>
              </div>
            </div>

            {/* File Preview */}
            <div className="grid grid-cols-4 gap-2 mb-4">
              {suggestion.files.slice(0, 4).map((file) => (
                <div
                  key={file.id}
                  className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center overflow-hidden"
                >
                  {file.thumbnail ? (
                    <img src={file.thumbnail} alt={file.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-2xl">
                      {file.type === 'folder' ? '📁' : file.type === 'image' ? '🖼️' : '📄'}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <div className="flex gap-3">
              <button className="flex-1 bg-gradient-to-r from-primary-500 to-accent-500 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2">
                <CheckCircle size={18} />
                Clean Up
              </button>
              <button className="px-6 bg-gray-100 text-gray-700 py-3 rounded-xl font-medium">View</button>
            </div>
          </div>
        ))}
      </div>

      {/* Clean All Button */}
      <button className="w-full mt-6 bg-gradient-to-r from-red-500 to-orange-500 text-white py-4 rounded-2xl font-bold shadow-lg">
        Clean All ({formatFileSize(totalSavings)})
      </button>
    </div>
  );
}
