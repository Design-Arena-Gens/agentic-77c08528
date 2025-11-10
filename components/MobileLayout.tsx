'use client';

import { useState } from 'react';
import { Home, Grid3x3, Sparkles, Share2, User } from 'lucide-react';
import MobileHome from './mobile/MobileHome';
import MobileCategories from './mobile/MobileCategories';
import MobileCleanup from './mobile/MobileCleanup';
import MobileShare from './mobile/MobileShare';
import MobileProfile from './mobile/MobileProfile';

type Tab = 'home' | 'categories' | 'cleanup' | 'share' | 'profile';

export default function MobileLayout() {
  const [activeTab, setActiveTab] = useState<Tab>('home');

  const tabs = [
    { id: 'home' as Tab, icon: Home, label: 'Home' },
    { id: 'categories' as Tab, icon: Grid3x3, label: 'Categories' },
    { id: 'cleanup' as Tab, icon: Sparkles, label: 'Clean-up' },
    { id: 'share' as Tab, icon: Share2, label: 'Share' },
    { id: 'profile' as Tab, icon: User, label: 'Profile' },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <MobileHome />;
      case 'categories':
        return <MobileCategories />;
      case 'cleanup':
        return <MobileCleanup />;
      case 'share':
        return <MobileShare />;
      case 'profile':
        return <MobileProfile />;
      default:
        return <MobileHome />;
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      <main className="flex-1 overflow-y-auto pb-20">
        {renderContent()}
      </main>

      {/* Floating Bottom Navigation */}
      <nav className="fixed bottom-4 left-4 right-4 bg-white rounded-3xl shadow-2xl border border-gray-200 z-50">
        <div className="flex justify-around items-center px-2 py-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all ${
                  isActive
                    ? 'bg-gradient-to-br from-primary-500 to-accent-500 text-white scale-110'
                    : 'text-gray-500 hover:bg-gray-100'
                }`}
              >
                <Icon size={20} />
                <span className="text-xs font-medium">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
