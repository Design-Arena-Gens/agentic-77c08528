'use client';

import { useState } from 'react';
import { ChevronLeft, Grid3x3, List } from 'lucide-react';
import { categories, mockFiles, formatFileSize } from '@/lib/mockData';

export default function MobileCategories() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  if (selectedCategory) {
    const category = categories.find((c) => c.id === selectedCategory);
    const categoryFiles = mockFiles.filter((f) => f.category === category?.name);

    return (
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelectedCategory(null)}
              className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center"
            >
              <ChevronLeft size={20} />
            </button>
            <h2 className="text-xl font-bold text-gray-900">{category?.name}</h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg ${
                viewMode === 'grid' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600'
              }`}
            >
              <Grid3x3 size={18} />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg ${
                viewMode === 'list' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600'
              }`}
            >
              <List size={18} />
            </button>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-6">
          {categoryFiles.length} items • {formatFileSize(category?.size || 0)}
        </p>

        {viewMode === 'grid' ? (
          <div className="grid grid-cols-2 gap-4">
            {categoryFiles.map((file) => (
              <div key={file.id} className="bg-white rounded-2xl p-4 shadow-lg">
                <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mb-3 flex items-center justify-center overflow-hidden">
                  {file.thumbnail ? (
                    <img src={file.thumbnail} alt={file.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl">
                      {file.type === 'folder' ? '📁' : file.type === 'image' ? '🖼️' : file.type === 'video' ? '🎥' : '📄'}
                    </span>
                  )}
                </div>
                <h4 className="font-medium text-gray-900 text-sm truncate">{file.name}</h4>
                <p className="text-xs text-gray-500 mt-1">{formatFileSize(file.size)}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {categoryFiles.map((file) => (
              <div key={file.id} className="bg-white rounded-2xl p-4 shadow-lg flex items-center gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
                  {file.thumbnail ? (
                    <img src={file.thumbnail} alt={file.name} className="w-full h-full object-cover rounded-xl" />
                  ) : (
                    <span className="text-2xl">
                      {file.type === 'folder' ? '📁' : file.type === 'image' ? '🖼️' : file.type === 'video' ? '🎥' : '📄'}
                    </span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-gray-900 truncate text-sm">{file.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">{formatFileSize(file.size)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Categories</h2>

      <div className="space-y-4">
        {categories.map((category) => (
          <div
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className="bg-white rounded-3xl p-6 shadow-lg file-card cursor-pointer"
          >
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 ${category.color} rounded-2xl flex items-center justify-center flex-shrink-0`}>
                <span className="text-3xl">📁</span>
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 mb-1">{category.name}</h3>
                <p className="text-sm text-gray-500">{category.count} items</p>
                <p className="text-xs text-gray-400 mt-1">{formatFileSize(category.size)}</p>
              </div>
              <div className="text-gray-400">→</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
