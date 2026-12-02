import React, { useState, useEffect, useRef } from 'react';
import {
  Download,
  ChevronDown,
  Menu,
  X,
  Settings as SettingsIcon
} from 'lucide-react';

interface HeaderProps {
  onNavigate: (tab: string, subTab?: string, initialTargetFormat?: string) => void;
  activeTab: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, activeTab }) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const [pdfMenuOpen, setPdfMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pdfMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    const handleClickOutside = (e: MouseEvent) => {
      if (pdfMenuRef.current && !pdfMenuRef.current.contains(e.target as Node)) {
        setPdfMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    } else {
      alert('Philes is PWA ready. To install, use "Install App" or your browser\'s address bar install icon.');
    }
  };

  const navigateAndClose = (tab: string, subTab?: string) => {
    setPdfMenuOpen(false);
    setMobileMenuOpen(false);
    onNavigate(tab, subTab);
  };

  const pdfQuickLinks = [
    { label: 'Merge PDF', subTab: 'merge' },
    { label: 'Split PDF', subTab: 'split' },
    { label: 'Compress PDF', subTab: 'compress' },
    { label: 'Rotate Pages', subTab: 'rotate' },
    { label: 'Delete Pages', subTab: 'delete' },
    { label: 'Add Watermark', subTab: 'watermark' },
    { label: 'Page Numbers', subTab: 'numbers' },
  ];

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'all-tools', label: 'All Tools' },
    { id: 'archive', label: 'Archives' },
    { id: 'devtools', label: 'Dev Tools' },
  ];

  return (
    <header className="border-b border-slate-200/90 bg-white/95 backdrop-blur-md sticky top-0 z-40">
      <div className="max-w-[1280px] mx-auto h-14 px-4 sm:px-6 flex items-center justify-between gap-6">
        {/* Left: Brandmark + Top Navigation */}
        <div className="flex items-center gap-8 h-full">
          <div
            className="flex items-center gap-2.5 cursor-pointer shrink-0"
            onClick={() => navigateAndClose('home')}
          >
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
              </svg>
            </div>
            <span className="font-bold text-[15px] tracking-tight text-slate-900">
              Philes
            </span>
          </div>

          {/* Desktop Horizontal Navigation Bar */}
          <nav className="hidden md:flex items-center gap-1 h-full">
            <button
              onClick={() => navigateAndClose('home')}
              className={`relative h-full px-3 flex items-center text-[13px] font-medium transition-colors ${
                activeTab === 'home'
                  ? 'text-blue-600 font-semibold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Home
              {activeTab === 'home' && (
                <span className="absolute bottom-0 inset-x-3 h-[2px] bg-blue-600 rounded-t-full" />
              )}
            </button>

            {/* PDF Tools Dropdown (Adobe style) */}
            <div ref={pdfMenuRef} className="relative h-full flex items-center">
              <button
                onClick={() => setPdfMenuOpen((prev) => !prev)}
                className={`relative h-full px-3 flex items-center gap-1 text-[13px] font-medium transition-colors ${
                  activeTab === 'pdf-tools'
                    ? 'text-blue-600 font-semibold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>PDF Tools</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${pdfMenuOpen ? 'rotate-180' : ''}`} />
                {activeTab === 'pdf-tools' && (
                  <span className="absolute bottom-0 inset-x-3 h-[2px] bg-blue-600 rounded-t-full" />
                )}
              </button>

              {pdfMenuOpen && (
                <div className="absolute left-0 top-full mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-lg py-1.5 z-50">
                  {pdfQuickLinks.map((item) => (
                    <button
                      key={item.subTab}
                      onClick={() => navigateAndClose('pdf-tools', item.subTab)}
                      className="w-full px-3.5 py-2 text-left text-[13px] text-slate-700 hover:bg-slate-50 hover:text-blue-600 transition-colors"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {navLinks
              .filter((l) => l.id !== 'home')
              .map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => navigateAndClose(item.id)}
                    className={`relative h-full px-3 flex items-center text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'text-blue-600 font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <span className="absolute bottom-0 inset-x-3 h-[2px] bg-blue-600 rounded-t-full" />
                    )}
                  </button>
                );
              })}
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {!isInstalled && (
            <button
              onClick={handleInstallClick}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200/80 transition-colors"
              title="Install as desktop utility application"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Install App</span>
            </button>
          )}

          <button
            onClick={() => navigateAndClose('settings')}
            className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeTab === 'settings'
                ? 'bg-blue-50 text-blue-600 border border-blue-200'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
            title="Settings & Privacy"
          >
            <SettingsIcon className="w-3.5 h-3.5" />
            <span>Settings</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Top Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1 shadow-md">
          {[
            { id: 'home', label: 'Home' },
            { id: 'pdf-tools', label: 'PDF Tools' },
            { id: 'all-tools', label: 'All Tools' },
            { id: 'archive', label: 'Archives' },
            { id: 'devtools', label: 'Dev Tools' },
            { id: 'settings', label: 'Settings' },
          ].map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => navigateAndClose(item.id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-600 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
