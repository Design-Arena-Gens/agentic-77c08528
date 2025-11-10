'use client';

import { Wifi, Share2, Send, Users, Clock } from 'lucide-react';
import { mockFiles, formatFileSize } from '@/lib/mockData';

export default function MobileShare() {
  const recentShares = mockFiles.slice(0, 3);

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Share Files</h2>

      {/* Share Methods */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl p-6 text-white shadow-lg">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mb-4">
            <Wifi size={28} />
          </div>
          <h3 className="font-bold mb-1">Nearby Share</h3>
          <p className="text-sm text-white/80">Share with nearby devices</p>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-gray-200">
          <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-blue-500 rounded-2xl flex items-center justify-center mb-4">
            <Send size={28} className="text-white" />
          </div>
          <h3 className="font-bold text-gray-900 mb-1">Quick Share</h3>
          <p className="text-sm text-gray-500">Share via apps</p>
        </div>
      </div>

      {/* Shared With */}
      <div className="bg-white rounded-3xl p-6 mb-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <Users size={24} className="text-primary-600" />
          <h3 className="font-bold text-gray-900">Shared With</h3>
        </div>
        <div className="flex -space-x-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="w-12 h-12 bg-gradient-to-br from-primary-300 to-accent-300 rounded-full border-4 border-white flex items-center justify-center text-white font-semibold"
            >
              {String.fromCharCode(64 + i)}
            </div>
          ))}
          <div className="w-12 h-12 bg-gray-200 rounded-full border-4 border-white flex items-center justify-center text-gray-600 font-semibold">
            +12
          </div>
        </div>
      </div>

      {/* Recent Shares */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Clock size={20} className="text-gray-500" />
          <h3 className="font-bold text-gray-900">Recent Shares</h3>
        </div>
        <div className="space-y-3">
          {recentShares.map((file) => (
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
                <p className="text-xs text-primary-600 mt-1">Shared with 3 people</p>
              </div>
              <button className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center text-primary-600">
                <Share2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Share New Button */}
      <button className="w-full mt-6 bg-gradient-to-r from-primary-500 to-accent-500 text-white py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2">
        <Share2 size={20} />
        Share New Files
      </button>
    </div>
  );
}
