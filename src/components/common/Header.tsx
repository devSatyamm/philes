import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Settings as SettingsIcon,
  Download,
  X,
  ArrowRight
} from 'lucide-react';
import { TOOLS_CATALOG, ToolDefinition } from '../../services/toolsCatalog';

interface HeaderProps {
  onNavigate: (tab: string, subTab?: string, initialTargetFormat?: string) => void;
  activeTab: string;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, activeTab }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // PWA Install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Keyboard shortcut '/' to search
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '/' && document.activeElement?.tagName !== 'INPUT' && document.activeElement?.tagName !== 'TEXTAREA') {
        e.preventDefault();
        searchRef.current?.querySelector('input')?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    // Close search dropdown on outside click
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('keydown', handleKeyDown);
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

  const filteredTools = searchQuery.trim()
    ? TOOLS_CATALOG.filter(
        (t) =>
          t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase()) ||
          (t.targetFormat && t.targetFormat.toLowerCase().includes(searchQuery.toLowerCase()))
      ).slice(0, 8)
    : [];

  const handleSelectTool = (tool: ToolDefinition) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    if (tool.viewTarget === 'pdf-tools') {
      onNavigate('pdf-tools', tool.viewSubTab);
    } else if (tool.viewTarget === 'devtools') {
      onNavigate('devtools', tool.viewSubTab);
    } else if (tool.viewTarget === 'archive') {
      onNavigate('archive', tool.viewSubTab);
    } else {
      // Home / Universal converter
      onNavigate('home', undefined, tool.targetFormat);
    }
  };

  return (
    <header className="h-[52px] border-b border-slate-200/80 bg-white/85 backdrop-blur-xl sticky top-0 z-40 px-4 md:px-6 flex items-center justify-between gap-4">
      {/* Left: Brandmark & Name */}
      <div
        className="flex items-center gap-2.5 cursor-pointer shrink-0"
        onClick={() => onNavigate('home')}
      >
        <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center text-white shadow-sm">
          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <polyline points="14 2 14 8 20 8" />
            <line x1="16" y1="13" x2="8" y2="13" />
            <line x1="16" y1="17" x2="8" y2="17" />
          </svg>
        </div>
        <span className="font-bold text-sm tracking-tight text-slate-900">
          Philes
        </span>
      </div>

      {/* Center: Search tools input */}
      <div ref={searchRef} className="relative flex-1 max-w-md hidden sm:block">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setIsSearchOpen(true);
            }}
            onFocus={() => setIsSearchOpen(true)}
            placeholder="Search tools... (Press / to search)"
            className="w-full h-8 pl-8 pr-8 bg-slate-100/80 hover:bg-slate-100 focus:bg-white border border-slate-200 focus:border-blue-500/60 rounded-lg text-xs text-slate-800 placeholder-slate-400 focus:outline-none transition-colors"
          />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery('');
                setIsSearchOpen(false);
              }}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* Search Results Dropdown */}
        {isSearchOpen && filteredTools.length > 0 && (
          <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl overflow-hidden z-50 divide-y divide-slate-100 animate-in fade-in duration-100">
            {filteredTools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => handleSelectTool(tool)}
                className="w-full px-3 py-2 text-left hover:bg-blue-50/70 flex items-center justify-between text-xs transition-colors group"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-slate-800 group-hover:text-blue-600">
                      {tool.name}
                    </span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200/70">
                      {tool.categoryLabel}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5 line-clamp-1">
                    {tool.description}
                  </p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* PWA Install */}
        {!isInstalled && (
          <button
            onClick={handleInstallClick}
            className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-medium text-slate-700 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title="Install as native desktop utility application"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Install</span>
          </button>
        )}

        {/* Settings Icon */}
        <button
          onClick={() => onNavigate('settings')}
          className={`p-1.5 rounded-md transition-colors ${
            activeTab === 'settings'
              ? 'text-blue-600 bg-blue-50'
              : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
          }`}
          title="Settings & Privacy"
        >
          <SettingsIcon className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
