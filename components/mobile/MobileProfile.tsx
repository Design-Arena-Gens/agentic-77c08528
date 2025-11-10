'use client';

import { User, Shield, Bell, Palette, HelpCircle, LogOut, ChevronRight } from 'lucide-react';
import { storageInfo, formatFileSize } from '@/lib/mockData';

export default function MobileProfile() {
  const settings = [
    { icon: Shield, label: 'Security & Privacy', color: 'text-blue-600', bg: 'bg-blue-100' },
    { icon: Bell, label: 'Notifications', color: 'text-purple-600', bg: 'bg-purple-100' },
    { icon: Palette, label: 'Appearance', color: 'text-pink-600', bg: 'bg-pink-100' },
    { icon: HelpCircle, label: 'Help & Support', color: 'text-green-600', bg: 'bg-green-100' },
  ];

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Profile</h2>

      {/* Profile Card */}
      <div className="bg-gradient-to-br from-primary-500 to-accent-500 rounded-3xl p-6 mb-6 text-white shadow-xl">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
            <User size={40} />
          </div>
          <div>
            <h3 className="font-bold text-xl mb-1">John Doe</h3>
            <p className="text-sm text-white/80">john.doe@email.com</p>
          </div>
        </div>

        <div className="bg-white/20 rounded-2xl p-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-white/80">Storage Used</span>
            <span className="text-sm font-semibold">
              {formatFileSize(storageInfo.used)} / {formatFileSize(storageInfo.total)}
            </span>
          </div>
          <div className="h-2 bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full"
              style={{ width: `${(storageInfo.used / storageInfo.total) * 100}%` }}
            />
          </div>
          <p className="text-xs text-white/80 mt-2">
            {((storageInfo.used / storageInfo.total) * 100).toFixed(1)}% used
          </p>
        </div>
      </div>

      {/* AI Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-lg text-center">
          <p className="text-2xl font-bold text-gray-900 mb-1">1,247</p>
          <p className="text-xs text-gray-500">Files Scanned</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-lg text-center">
          <p className="text-2xl font-bold text-gray-900 mb-1">23</p>
          <p className="text-xs text-gray-500">Threats Blocked</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-lg text-center">
          <p className="text-2xl font-bold text-gray-900 mb-1">4.2 GB</p>
          <p className="text-xs text-gray-500">Space Saved</p>
        </div>
      </div>

      {/* Settings */}
      <div className="space-y-3 mb-6">
        {settings.map((setting) => {
          const Icon = setting.icon;
          return (
            <div key={setting.label} className="bg-white rounded-2xl p-4 shadow-lg flex items-center gap-4 cursor-pointer hover:shadow-xl transition-shadow">
              <div className={`w-12 h-12 ${setting.bg} rounded-xl flex items-center justify-center`}>
                <Icon size={24} className={setting.color} />
              </div>
              <span className="flex-1 font-medium text-gray-900">{setting.label}</span>
              <ChevronRight size={20} className="text-gray-400" />
            </div>
          );
        })}
      </div>

      {/* AI Premium Banner */}
      <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl p-6 mb-6 text-white shadow-xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            ⚡
          </div>
          <h3 className="font-bold text-lg">Upgrade to Premium</h3>
        </div>
        <p className="text-sm text-white/90 mb-4">
          Get advanced AI features, unlimited cloud storage, and priority support.
        </p>
        <button className="w-full bg-white text-orange-600 py-3 rounded-xl font-bold">Upgrade Now</button>
      </div>

      {/* Logout */}
      <button className="w-full bg-white text-red-600 py-4 rounded-2xl font-bold shadow-lg flex items-center justify-center gap-2">
        <LogOut size={20} />
        Sign Out
      </button>
    </div>
  );
}
