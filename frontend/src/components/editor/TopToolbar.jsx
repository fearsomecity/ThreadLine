import React from 'react';
import {
  Undo2,
  Redo2,
  Maximize2,
  Share2,
  ShieldCheck,
  Play,
  CheckCircle2,
  CloudUpload,
  ArrowLeft,
} from 'lucide-react';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';

export function TopToolbar({
  projectName,
  setProjectName,
  saveStatus = 'saved',
  onSave,
  onUndo,
  onRedo,
  canUndo = true,
  canRedo = false,
  onFitView,
  onOpenShare,
  onToggleAnalysis,
  analysisOpen,
  issuesCount = { critical: 0, warning: 0, info: 0 },
  onSimulate,
  isSimulating = false,
  onBackToDashboard,
}) {
  const totalIssues = issuesCount.critical + issuesCount.warning + issuesCount.info;

  return (
    <div className="mx-4 my-2 px-3.5 py-1.5 rounded-2xl bg-surface-raised/95 border border-white/[0.08] shadow-card flex items-center justify-between select-none z-30">
      {/* Left section: Project title & Back */}
      <div className="flex items-center gap-2.5">
        <button
          onClick={onBackToDashboard}
          title="Back to Projects"
          className="h-8 w-8 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] flex items-center justify-center text-slate-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Architecture Title..."
            className="bg-transparent text-white font-medium text-xs hover:bg-white/[0.04] focus:bg-white/[0.06] px-2.5 py-1 rounded-full border border-transparent hover:border-white/[0.08] focus:border-indigo-500/50 focus:outline-none transition-colors w-56"
          />

          {/* Autosave Status Pill */}
          <div className="flex items-center gap-1.5 text-xs font-mono pl-2 border-l border-white/[0.08]">
            {saveStatus === 'saved' && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-soothe-emerald/10 text-soothe-emerald text-[10px]">
                <CheckCircle2 className="h-2.5 w-2.5" />
                <span>Saved</span>
              </span>
            )}
            {saveStatus === 'saving' && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.06] text-slate-300 text-[10px]">
                <CloudUpload className="h-2.5 w-2.5 animate-pulse" />
                <span>Saving...</span>
              </span>
            )}
            {saveStatus === 'unsaved' && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-soothe-amber/10 text-soothe-amber text-[10px]">
                <span className="h-1 w-1 rounded-full bg-soothe-amber" />
                <span>Unsaved</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Middle: Canvas Controls (Undo, Redo, Zoom) */}
      <div className="flex items-center gap-1 bg-surface-ground border border-white/[0.06] rounded-full p-0.5 px-1">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className="h-7 w-7 rounded-full text-slate-400 hover:text-white hover:bg-white/[0.08] disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center transition-colors"
        >
          <Undo2 className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          className="h-7 w-7 rounded-full text-slate-400 hover:text-white hover:bg-white/[0.08] disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center transition-colors"
        >
          <Redo2 className="h-3.5 w-3.5" />
        </button>
        <div className="h-3.5 w-px bg-white/[0.08] mx-0.5" />
        <button
          onClick={onFitView}
          title="Fit View"
          className="h-7 w-7 rounded-full text-slate-400 hover:text-white hover:bg-white/[0.08] flex items-center justify-center transition-colors"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Right: Validation, Simulation & Share */}
      <div className="flex items-center gap-2">
        {/* Validate Rules Engine Button */}
        <button
          onClick={onToggleAnalysis}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium transition-all ${
            analysisOpen
              ? 'bg-white/[0.12] border-white/20 text-white shadow-sm'
              : 'bg-white/[0.04] border-white/[0.08] text-slate-300 hover:bg-white/[0.08] hover:text-white'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5 text-slate-400" />
          <span>Rules Analysis</span>
          {totalIssues > 0 && (
            <span
              className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono ${
                issuesCount.critical > 0
                  ? 'bg-soothe-rose/20 text-soothe-rose'
                  : 'bg-soothe-amber/20 text-soothe-amber'
              }`}
            >
              {totalIssues}
            </span>
          )}
        </button>

        {/* Request Flow Simulation */}
        <button
          onClick={onSimulate}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium transition-all ${
            isSimulating
              ? 'bg-indigo-600 text-white border-indigo-500'
              : 'bg-white/[0.04] border-white/[0.08] text-slate-300 hover:bg-white/[0.08] hover:text-white'
          }`}
        >
          <Play className="h-3 w-3" />
          <span>{isSimulating ? 'Simulating...' : 'Simulate'}</span>
        </button>

        {/* Share Button */}
        <button
          onClick={onOpenShare}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-300 hover:text-white text-xs font-medium transition-colors"
        >
          <Share2 className="h-3 w-3" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}
