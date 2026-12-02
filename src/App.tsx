import React, { useState, useEffect } from 'react';
import { Header } from './components/common/Header';
import { HomePage } from './components/home/HomePage';
import { AllToolsPage } from './components/tools/AllToolsPage';
import { Settings } from './components/settings/Settings';
import { PdfToolkit } from './components/pdf/PdfToolkit';
import { DevTools } from './components/devtools/DevTools';
import { ArchiveManager } from './components/archive/ArchiveManager';
import { Footer } from './components/common/Footer';
import { networkMonitor } from './services/networkMonitor';
import bgLight from './assets/bg-light.jpg';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [activeSubTab, setActiveSubTab] = useState<string | undefined>(undefined);
  const [presetTargetFormat, setPresetTargetFormat] = useState<string | null>(null);

  useEffect(() => {
    // Initialize zero-leak network monitor on boot
    networkMonitor.init();
    // Ensure light-only mode
    document.documentElement.classList.remove('dark');
  }, []);

  const handleNavigate = (tab: string, subTab?: string, initialTargetFormat?: string) => {
    setActiveTab(tab);
    setActiveSubTab(subTab);
    if (initialTargetFormat) {
      setPresetTargetFormat(initialTargetFormat);
    } else {
      setPresetTargetFormat(null);
    }
    // Scroll viewport to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen text-slate-900 flex flex-col antialiased selection:bg-blue-600/20 selection:text-blue-900 overflow-x-hidden">
      {/* Clean Light Ambient Wallpaper */}
      <div
        className="fixed inset-0 pointer-events-none z-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bgLight})`,
        }}
      />

      {/* Main Interactive App Container */}
      <div className="relative z-10 flex-1 flex flex-col min-h-screen bg-transparent">
        {/* Top Navigation Bar */}
        <Header activeTab={activeTab} onNavigate={handleNavigate} />

        {/* Full-Width Dynamic Viewport Container */}
        <main className="flex-1 flex flex-col justify-between">
          <div className="flex-1">
            {activeTab === 'home' && (
              <HomePage
                onNavigate={handleNavigate}
                presetTargetFormat={presetTargetFormat}
              />
            )}

            {activeTab === 'all-tools' && (
              <AllToolsPage onNavigate={handleNavigate} />
            )}

            {activeTab === 'settings' && (
              <Settings />
            )}

            {activeTab === 'pdf-tools' && (
              <div className="max-w-[1120px] mx-auto py-4 px-2 sm:px-4">
                <PdfToolkit initialMode={activeSubTab as any} />
              </div>
            )}

            {activeTab === 'devtools' && (
              <div className="max-w-[1120px] mx-auto py-4 px-2 sm:px-4">
                <DevTools initialTab={activeSubTab as any} />
              </div>
            )}

            {activeTab === 'archive' && (
              <div className="max-w-[1120px] mx-auto py-4 px-2 sm:px-4">
                <ArchiveManager initialTab={activeSubTab as any} />
              </div>
            )}
          </div>

          {/* Persistent Global Footer */}
          <Footer onNavigate={handleNavigate} />
        </main>
      </div>
    </div>
  );
}

export default App;
