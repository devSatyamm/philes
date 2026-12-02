import React, { useState, useEffect } from 'react';
import {
  Trash2,
  HardDrive,
  RefreshCw,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';
import { storageService } from '../../services/storageService';

export const FileManager: React.FC = () => {
  const [storageStats, setStorageStats] = useState<{ usageMB: number; quotaMB: number; percentage: number }>({
    usageMB: 0,
    quotaMB: 0,
    percentage: 0,
  });
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  useEffect(() => {
    loadStorage();
  }, []);

  const loadStorage = async () => {
    const stats = await storageService.getStorageEstimate();
    setStorageStats(stats);
  };

  const handleClearAllData = async () => {
    await storageService.clearAllLocalData();
    setShowClearConfirm(false);
    loadStorage();
    alert('All local database records, preferences, and cached buffers have been completely purged.');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-16">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            Storage &amp; Privacy Inspector
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Zero-Trace Sandbox: Verify local data usage and purge all browser-cached state.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowClearConfirm(true)}
            className="px-3.5 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold border border-rose-200 transition-colors flex items-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Purge All Local State</span>
          </button>
        </div>
      </div>

      {/* Storage Information Card */}
      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
              <HardDrive className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800">Device Storage Quota &amp; Cache</h3>
              <p className="text-xs text-slate-500">Browser IndexedDB and Service Worker cache allocation</p>
            </div>
          </div>
          <button
            onClick={loadStorage}
            className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs text-slate-600">
            <span>Used: <strong className="text-slate-900">{storageStats.usageMB} MB</strong></span>
            <span>Allocated Quota: <strong className="text-slate-900">{storageStats.quotaMB.toLocaleString()} MB</strong></span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full"
              style={{ width: `${Math.max(1, storageStats.percentage)}%` }}
            />
          </div>
          <p className="text-[11px] text-slate-500">
            Philes processes files in volatile in-memory buffers only. No files, logs, or past records are kept on disk.
          </p>
        </div>
      </div>

      {/* Zero Trace Security Guarantee */}
      <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
        <div className="flex items-center gap-2.5 text-emerald-700">
          <ShieldCheck className="w-5 h-5" />
          <h3 className="text-sm font-semibold text-slate-900">Strict Zero-Trace Architecture</h3>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Philes operates in pure ephemeral RAM mode. When conversion jobs finish, all document memory is garbage-collected. No conversion history, filenames, metadata, or traces remain in IndexedDB or localStorage.
        </p>
      </div>

      {/* Confirmation Modal for Purge All */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center gap-3 text-rose-600">
              <AlertTriangle className="w-6 h-6" />
              <h3 className="text-base font-semibold text-slate-900">Purge All Local Data?</h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              This will reset all user preferences and wipe any cached buffers.
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleClearAllData}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-semibold shadow-md"
              >
                Confirm Purge
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

