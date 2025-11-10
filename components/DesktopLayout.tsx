'use client';

import { useState } from 'react';
import {
  Home,
  Image,
  Video,
  Music,
  FileText,
  Download,
  Package,
  Folder,
  MessageSquare,
  Star,
  Clock,
  Trash2,
  Search,
  Grid3x3,
  List,
  ChevronRight,
  Sparkles,
  Shield,
  TrendingUp,
} from 'lucide-react';
import { mockFiles, formatFileSize, getFileIcon, categories, storageInfo, aiInsights } from '@/lib/mockData';
import { FileItem } from '@/lib/types';

const sidebarItems = [
  { icon: Home, label: 'Home', id: 'home' },
  { icon: Star, label: 'Starred', id: 'starred' },
  { icon: Clock, label: 'Recent', id: 'recent' },
  { icon: Trash2, label: 'Trash', id: 'trash', divider: true },
  { icon: Image, label: 'Images', id: 'images', color: 'text-pink-500' },
  { icon: Video, label: 'Videos', id: 'videos', color: 'text-purple-500' },
  { icon: FileText, label: 'Documents', id: 'documents', color: 'text-blue-500' },
  { icon: Music, label: 'Audio', id: 'audio', color: 'text-green-500' },
  { icon: Download, label: 'Downloads', id: 'downloads', color: 'text-orange-500' },
  { icon: Package, label: 'Apps', id: 'apps', color: 'text-red-500' },
  { icon: MessageSquare, label: 'WhatsApp', id: 'whatsapp', color: 'text-green-600' },
];

export default function DesktopLayout() {
  const [selectedItem, setSelectedItem] = useState('home');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [selectedFile, setSelectedFile] = useState<FileItem | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredFiles = mockFiles.filter((file) =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-screen flex bg-gray-50">
      {/* Left Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center">
              <Folder className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">SmartFiles</h1>
              <p className="text-xs text-gray-500">AI-Powered</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <div className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.id}>
                  {item.divider && <div className="my-4 border-t border-gray-200" />}
                  <button
                    onClick={() => setSelectedItem(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      selectedItem === item.id
                        ? 'bg-gradient-to-r from-primary-500 to-accent-500 text-white shadow-lg'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon
                      size={20}
                      className={selectedItem === item.id ? '' : item.color || ''}
                    />
                    <span className="font-medium">{item.label}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </nav>

        {/* Storage Info */}
        <div className="p-4 border-t border-gray-200">
          <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Storage</span>
              <span className="text-xs text-gray-500">
                {formatFileSize(storageInfo.used)} / {formatFileSize(storageInfo.total)}
              </span>
            </div>
            <div className="h-2 bg-white rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary-500 to-accent-500 rounded-full"
                style={{ width: `${(storageInfo.used / storageInfo.total) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2">
              {((storageInfo.used / storageInfo.total) * 100).toFixed(1)}% used
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="bg-white border-b border-gray-200 p-6">
          <div className="flex items-center justify-between">
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search files and folders..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
              </div>
            </div>
            <div className="flex items-center gap-2 ml-4">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg ${
                  viewMode === 'grid' ? 'bg-primary-100 text-primary-600' : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                <Grid3x3 size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg ${
                  viewMode === 'list' ? 'bg-primary-100 text-primary-600' : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                <List size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* File List */}
        <div className="flex-1 overflow-y-auto p-6">
          {selectedItem === 'home' && (
            <>
              {/* AI Insights Banner */}
              <div className="mb-6 bg-gradient-to-r from-primary-500 to-accent-500 rounded-2xl p-6 text-white">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Sparkles size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">AI Insights</h3>
                      <p className="text-white/90 mb-4">
                        Your files are optimized and secure. Free up 1.5 GB with smart cleanup.
                      </p>
                      <button className="bg-white text-primary-600 px-6 py-2 rounded-lg font-medium hover:bg-white/90 transition-colors">
                        View Details
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="text-center">
                      <Shield size={32} className="mb-1 mx-auto" />
                      <p className="text-sm opacity-90">Secure</p>
                    </div>
                    <div className="text-center">
                      <TrendingUp size={32} className="mb-1 mx-auto" />
                      <p className="text-sm opacity-90">Optimized</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Access Categories */}
              <div className="mb-8">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">Categories</h2>
                <div className="grid grid-cols-3 gap-4">
                  {categories.map((category) => (
                    <div
                      key={category.id}
                      className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow cursor-pointer file-card"
                      onClick={() => setSelectedItem(category.id)}
                    >
                      <div className={`w-12 h-12 ${category.color} rounded-xl flex items-center justify-center mb-4`}>
                        <span className="text-white text-2xl">📁</span>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-1">{category.name}</h3>
                      <p className="text-sm text-gray-500">{category.count} items</p>
                      <p className="text-xs text-gray-400 mt-1">{formatFileSize(category.size)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Files Grid/List */}
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              {selectedItem === 'home' ? 'Recent Files' : `${selectedItem.charAt(0).toUpperCase() + selectedItem.slice(1)}`}
            </h2>
          </div>

          {viewMode === 'grid' ? (
            <div className="grid grid-cols-4 gap-4">
              {filteredFiles.map((file) => (
                <div
                  key={file.id}
                  onClick={() => setSelectedFile(file)}
                  className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all cursor-pointer file-card"
                >
                  <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl mb-3 flex items-center justify-center overflow-hidden">
                    {file.thumbnail ? (
                      <img src={file.thumbnail} alt={file.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-4xl">
                        {file.type === 'folder' ? '📁' : file.type === 'image' ? '🖼️' : file.type === 'video' ? '🎥' : '📄'}
                      </span>
                    )}
                  </div>
                  <h4 className="font-medium text-gray-900 text-sm truncate mb-1">{file.name}</h4>
                  <p className="text-xs text-gray-500">{formatFileSize(file.size)}</p>
                  {file.aiInsights && file.aiInsights.length > 0 && (
                    <div className="mt-2 flex items-center gap-1 text-xs text-primary-600">
                      <Sparkles size={12} />
                      <span>{file.aiInsights[0]}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              {filteredFiles.map((file, index) => (
                <div
                  key={file.id}
                  onClick={() => setSelectedFile(file)}
                  className={`flex items-center gap-4 p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                    index !== filteredFiles.length - 1 ? 'border-b border-gray-100' : ''
                  }`}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
                    {file.thumbnail ? (
                      <img src={file.thumbnail} alt={file.name} className="w-full h-full object-cover rounded-lg" />
                    ) : (
                      <span className="text-2xl">
                        {file.type === 'folder' ? '📁' : file.type === 'image' ? '🖼️' : file.type === 'video' ? '🎥' : '📄'}
                      </span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-gray-900 truncate">{file.name}</h4>
                    <p className="text-sm text-gray-500">
                      {formatFileSize(file.size)} • {file.modified.toLocaleDateString()}
                    </p>
                  </div>
                  {file.aiInsights && file.aiInsights.length > 0 && (
                    <div className="flex items-center gap-1 text-xs text-primary-600">
                      <Sparkles size={14} />
                      <span>{file.aiInsights[0]}</span>
                    </div>
                  )}
                  <ChevronRight size={20} className="text-gray-400" />
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Right Panel - File Details */}
      {selectedFile && (
        <aside className="w-80 bg-white border-l border-gray-200 overflow-y-auto">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Details</h3>
              <button onClick={() => setSelectedFile(null)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>

            {/* File Preview */}
            <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl mb-6 flex items-center justify-center overflow-hidden">
              {selectedFile.thumbnail ? (
                <img src={selectedFile.thumbnail} alt={selectedFile.name} className="w-full h-full object-cover" />
              ) : (
                <span className="text-6xl">
                  {selectedFile.type === 'folder'
                    ? '📁'
                    : selectedFile.type === 'image'
                    ? '🖼️'
                    : selectedFile.type === 'video'
                    ? '🎥'
                    : '📄'}
                </span>
              )}
            </div>

            {/* File Info */}
            <div className="space-y-4 mb-6">
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">{selectedFile.name}</h4>
                <p className="text-sm text-gray-500">{selectedFile.type}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 mb-1">Size</p>
                  <p className="font-medium text-gray-900">{formatFileSize(selectedFile.size)}</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Modified</p>
                  <p className="font-medium text-gray-900">{selectedFile.modified.toLocaleDateString()}</p>
                </div>
              </div>

              <div>
                <p className="text-gray-500 text-sm mb-1">Location</p>
                <p className="font-medium text-gray-900 text-sm">{selectedFile.path}</p>
              </div>
            </div>

            {/* AI Insights */}
            {selectedFile.aiInsights && selectedFile.aiInsights.length > 0 && (
              <div className="bg-gradient-to-br from-primary-50 to-accent-50 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles size={18} className="text-primary-600" />
                  <h4 className="font-semibold text-gray-900">AI Insights</h4>
                </div>
                <ul className="space-y-2">
                  {selectedFile.aiInsights.map((insight, index) => (
                    <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                      <span className="text-primary-500 mt-0.5">•</span>
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Security Status */}
            {selectedFile.isSecure && (
              <div className="bg-green-50 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2">
                  <Shield size={18} className="text-green-600" />
                  <span className="text-sm font-medium text-green-900">Secure File</span>
                </div>
                <p className="text-xs text-green-700 mt-1">This file has been verified and is safe.</p>
              </div>
            )}

            {/* Actions */}
            <div className="space-y-2">
              <button className="w-full bg-gradient-to-r from-primary-500 to-accent-500 text-white py-3 rounded-xl font-medium hover:shadow-lg transition-shadow">
                Open
              </button>
              <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors">
                Share
              </button>
              <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-xl font-medium hover:bg-gray-200 transition-colors">
                Delete
              </button>
            </div>
          </div>
        </aside>
      )}
    </div>
  );
}
