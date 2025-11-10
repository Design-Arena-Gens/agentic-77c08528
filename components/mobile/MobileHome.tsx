'use client';

import { Search, Mic, Bell, Sparkles, TrendingUp, Shield } from 'lucide-react';
import { mockFiles, formatFileSize, storageInfo, categories } from '@/lib/mockData';

export default function MobileHome() {
  return (
    <div className="p-4 pb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">SmartFiles</h1>
          <p className="text-sm text-gray-500">AI-Powered Manager</p>
        </div>
        <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
          <Bell size={20} className="text-gray-700" />
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative mb-6">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search files..."
          className="w-full pl-12 pr-12 py-4 bg-white rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
        />
        <button className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-500">
          <Mic size={20} />
        </button>
      </div>

      {/* AI Insights Card */}
      <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl p-6 mb-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <Sparkles size={24} />
          </div>
          <div>
            <h3 className="font-bold text-lg">AI Insights</h3>
            <p className="text-sm text-white/80">Smart recommendations</p>
          </div>
        </div>
        <p className="text-white/90 mb-4">
          Your files are secure and optimized. Free up 1.5 GB with smart cleanup suggestions.
        </p>
        <div className="flex gap-3">
          <div className="flex-1 bg-white/20 rounded-xl p-3 text-center">
            <Shield size={24} className="mx-auto mb-1" />
            <p className="text-xs">Secure</p>
          </div>
          <div className="flex-1 bg-white/20 rounded-xl p-3 text-center">
            <TrendingUp size={24} className="mx-auto mb-1" />
            <p className="text-xs">Optimized</p>
          </div>
        </div>
      </div>

      {/* Storage Card */}
      <div className="bg-white rounded-3xl p-6 mb-6 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-900">Storage</h3>
          <span className="text-sm text-gray-500">
            {formatFileSize(storageInfo.used)} / {formatFileSize(storageInfo.total)}
          </span>
        </div>
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
            style={{ width: `${(storageInfo.used / storageInfo.total) * 100}%` }}
          />
        </div>
        <p className="text-sm text-gray-600">
          {((storageInfo.used / storageInfo.total) * 100).toFixed(1)}% used •{' '}
          {formatFileSize(storageInfo.total - storageInfo.used)} free
        </p>
      </div>

      {/* Categories Grid */}
      <div className="mb-6">
        <h3 className="font-bold text-gray-900 mb-4">Categories</h3>
        <div className="grid grid-cols-2 gap-4">
          {categories.slice(0, 4).map((category) => (
            <div key={category.id} className="bg-white rounded-3xl p-5 shadow-lg file-card">
              <div className={`w-14 h-14 ${category.color} rounded-2xl flex items-center justify-center mb-3`}>
                <span className="text-2xl">📁</span>
              </div>
              <h4 className="font-semibold text-gray-900 mb-1">{category.name}</h4>
              <p className="text-sm text-gray-500">{category.count} items</p>
              <p className="text-xs text-gray-400 mt-1">{formatFileSize(category.size)}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Files */}
      <div>
        <h3 className="font-bold text-gray-900 mb-4">Recent Files</h3>
        <div className="space-y-3">
          {mockFiles.slice(0, 5).map((file) => (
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
                <p className="text-xs text-gray-500 mt-1">
                  {formatFileSize(file.size)} • {file.modified.toLocaleDateString()}
                </p>
                {file.aiInsights && file.aiInsights.length > 0 && (
                  <div className="flex items-center gap-1 text-xs text-primary-600 mt-1">
                    <Sparkles size={12} />
                    <span className="truncate">{file.aiInsights[0]}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
