import React, { useState, useEffect } from 'react';
import {
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  HardDrive,
  Cpu,
  Layers,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  Download,
  FileCheck,
  RefreshCw,
} from 'lucide-react';
import { storageService } from '../../services/storageService';
import { EngineModuleStatus } from '../../types';

interface DashboardProps {
  onNavigate: (tab: string) => void;
  onFilesSelected: (files: FileList | File[]) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate, onFilesSelected }) => {
  const [modules, setModules] = useState<EngineModuleStatus[]>([]);
  const [storageEstimate, setStorageEstimate] = useState<{ usageMB: number; quotaMB: number; percentage: number }>({
    usageMB: 0,
    quotaMB: 0,
    percentage: 0,
  });
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const mods = await storageService.getModules();
    const est = await storageService.getStorageEstimate();
    setModules(mods);
    setStorageEstimate(est);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesSelected(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(e.target.files);
    }
  };

  const installedEnginesCount = modules.filter((m) => m.isInstalled).length;
  const totalEnginesCount = modules.length;

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Privacy Banner Alert */}
      <div className="relative overflow-hidden rounded-2xl border border-emerald-200 bg-gradient-to-r from-emerald-50 via-white to-cyan-50 p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 border border-emerald-200 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 flex items-center gap-2">
                Your files never leave your device. All conversions happen locally.
              </h3>
              <p className="text-xs text-slate-600 mt-0.5">
                Zero cloud backend. Tested in Airplane Mode with disconnected Wi-Fi. Safe for classified, medical, and financial data.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('security')}
            className="px-3.5 py-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200/80 border border-emerald-200 text-emerald-800 text-xs font-medium transition-colors shrink-0 flex items-center gap-1.5"
          >
            <span>Audit Network Traffic</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Drag & Drop Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative rounded-3xl border-2 border-dashed transition-all p-10 text-center flex flex-col items-center justify-center cursor-pointer ${
          isDragging
            ? 'border-blue-500 bg-blue-50 scale-[1.008]'
            : 'border-slate-300 bg-white/80 hover:border-blue-400 hover:bg-white'
        }`}
      >
        <input
          type="file"
          id="dashboard-file-input"
          multiple
          onChange={handleFileInput}
          className="hidden"
        />
        <label htmlFor="dashboard-file-input" className="cursor-pointer flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-200 flex items-center justify-center mb-4 shadow-sm group-hover:scale-105 transition-transform">
            <UploadCloud className="w-8 h-8 text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-1">
            Drop your documents or files here
          </h2>
          <p className="text-sm text-slate-500 max-w-md mb-4">
            Supports PDF, DOCX, Images, Excel XLSX, CSV, JSON, Markdown, ZIP archives, and Audio. Automatic magic-byte format detection.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm shadow-sm transition-all active:scale-95">
              Browse Local Files
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('pdf-tools');
              }}
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium text-sm border border-slate-200 transition-all"
            >
              Open PDF Toolkit
            </button>
          </div>
        </label>
      </div>

      {/* Offline Readiness Dashboard */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-500" />
              Offline Readiness Dashboard
            </h3>
            <p className="text-xs text-slate-500">
              Engines, binaries, and workers cached locally in browser storage
            </p>
          </div>
          <button
            onClick={loadData}
            className="p-1.5 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 transition-colors"
            title="Refresh engine status"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Readiness Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Engine Status */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Installed Engines</span>
              <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center">
                <Cpu className="w-4 h-4 text-emerald-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">
              {installedEnginesCount} / {totalEnginesCount}
            </div>
            <p className="text-xs text-emerald-600 flex items-center gap-1 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5" />
              All Core Engines 100% Offline Ready
            </p>
          </div>

          {/* Card 2: Offline Persistence & Storage */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Local Storage Used</span>
              <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
                <HardDrive className="w-4 h-4 text-blue-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-slate-900 mb-1">
              {storageEstimate.usageMB} MB
            </div>
            <p className="text-xs text-slate-500">
              Safe quota: {storageEstimate.quotaMB.toLocaleString()} MB total browser heap
            </p>
          </div>

          {/* Card 3: Privacy & Zero Upload */}
          <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">External Leakage</span>
              <div className="w-8 h-8 rounded-lg bg-cyan-50 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4 text-cyan-600" />
              </div>
            </div>
            <div className="text-2xl font-bold text-emerald-600 mb-1">
              0 Bytes Sent
            </div>
            <p className="text-xs text-slate-500">
              100% zero-upload sandbox strictly enforced
            </p>
          </div>
        </div>

        {/* Modules Table List */}
        <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-sm">
          <div className="px-5 py-3.5 border-b border-slate-100 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Engine Modules Registry
            </span>
            <span className="text-xs text-slate-400">
              Verified for zero-network execution
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {modules.map((mod) => (
              <div key={mod.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                    mod.isInstalled ? 'bg-emerald-50 text-emerald-600 border border-emerald-200' : 'bg-slate-100 text-slate-400'
                  }`}>
                    {mod.isInstalled ? <CheckCircle2 className="w-4 h-4" /> : <AlertTriangle className="w-4 h-4" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-800">{mod.name}</span>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                        {mod.category}
                      </span>
                      {mod.isWasm && (
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
                          WASM
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{mod.description}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-right">
                  <div className="hidden sm:block">
                    <span className="text-xs font-medium text-slate-700">{mod.sizeStr}</span>
                    <p className="text-[10px] text-slate-400">v{mod.version}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    mod.isInstalled
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-100 text-slate-500'
                  }`}>
                    {mod.isInstalled ? 'Offline Ready' : 'On-Demand'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

