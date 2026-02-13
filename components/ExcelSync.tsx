
import React, { useState } from 'react';

const ExcelSync: React.FC = () => {
  const [syncStatus, setSyncStatus] = useState<'idle' | 'syncing' | 'success' | 'error'>('idle');
  const [lastSync, setLastSync] = useState<string>(new Date().toLocaleString());

  const handleSync = () => {
    setSyncStatus('syncing');
    // Simulate API call to Microsoft Graph / OneDrive
    setTimeout(() => {
      setSyncStatus('success');
      setLastSync(new Date().toLocaleString());
      setTimeout(() => setSyncStatus('idle'), 3000);
    }, 2500);
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-slate-800">Excel Backend Integration</h3>
          <p className="text-sm text-slate-500">Connected to <strong>Mesob_Main_Database.xlsx</strong> on OneDrive</p>
        </div>
        <div className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-xs font-bold border border-emerald-100 flex items-center gap-1">
           <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
           Live Connection
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-1 font-semibold">Last Auto-Sync</div>
          <div className="text-sm font-medium text-slate-700">{lastSync}</div>
        </div>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-1 font-semibold">Records Scanned</div>
          <div className="text-sm font-medium text-slate-700">15,482 Members</div>
        </div>
        <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
          <div className="text-xs text-slate-500 uppercase tracking-wider mb-1 font-semibold">Conflict Resolution</div>
          <div className="text-sm font-medium text-emerald-600">Auto-Merge Active</div>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <button 
          onClick={handleSync}
          disabled={syncStatus === 'syncing'}
          className={`flex items-center gap-2 px-6 py-2 rounded-lg font-semibold transition-all ${
            syncStatus === 'syncing' 
              ? 'bg-slate-200 text-slate-500 cursor-not-allowed'
              : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md active:scale-95'
          }`}
        >
          {syncStatus === 'syncing' ? (
            <><i className="fas fa-spinner fa-spin"></i> Synchronizing...</>
          ) : (
            <><i className="fas fa-sync-alt"></i> Manual Sync Now</>
          )}
        </button>
        <button className="flex items-center gap-2 px-6 py-2 rounded-lg font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all">
          <i className="fas fa-file-excel text-emerald-600"></i> Open Cloud Spreadsheet
        </button>
        <button className="flex items-center gap-2 px-6 py-2 rounded-lg font-semibold bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 transition-all">
          <i className="fas fa-history"></i> Sync Logs
        </button>
      </div>

      {syncStatus === 'success' && (
        <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm rounded-lg flex items-center gap-2 animate-in fade-in zoom-in duration-300">
          <i className="fas fa-check-circle"></i> Sync completed successfully. All 15,482 records are up to date.
        </div>
      )}
    </div>
  );
};

export default ExcelSync;
