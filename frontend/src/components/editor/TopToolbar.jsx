import React from 'react';
import {
  Undo2,
  Redo2,
  Maximize2,
  Share2,
  ShieldCheck,
  Play,
  ArrowLeft,
  Cloud,
  Check,
  Save,
} from 'lucide-react';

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
    <div className="h-11 border-b border-neutral-800 bg-[#121212] px-3.5 flex items-center justify-between select-none z-30 shrink-0">
      {/* Left: Project title & Back */}
      <div className="flex items-center gap-2">
        <button
          onClick={onBackToDashboard}
          title="Back to Projects"
          className="h-7 w-7 rounded-md bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
        </button>

        <img
          src="/logo-icon.png"
          alt="Threadline"
          className="h-6 w-6 object-contain shrink-0 filter drop-shadow-sm"
        />

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Architecture Title..."
            className="bg-transparent text-white font-medium text-xs hover:bg-white/5 focus:bg-white/10 px-2 py-1 rounded-md border border-transparent hover:border-neutral-700 focus:border-neutral-600 focus:outline-none transition-colors w-28 sm:w-48"
          />

          {/* Autosave Status / Cloud Save Button */}
          <div className="hidden sm:flex items-center gap-2 pl-3 text-xs border-l border-neutral-800">
            {saveStatus === 'saved' && (
              <span className="flex items-center gap-1.5 text-xs text-neutral-400" title="All changes saved to MongoDB Atlas">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[11px] text-neutral-400">Saved</span>
              </span>
            )}
            {saveStatus === 'saving' && (
              <span className="flex items-center gap-1.5 text-xs text-neutral-400">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
                <span className="text-[11px] text-neutral-300">Saving...</span>
              </span>
            )}
            {saveStatus === 'unsaved' && (
              <button
                type="button"
                onClick={onSave}
                title="Click to save immediately to MongoDB Atlas"
                className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 hover:bg-amber-500/25 text-[11px] font-medium transition-colors cursor-pointer"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-amber-400 animate-ping" />
                <span>Save</span>
              </button>
            )}
          </div>
        </div>
      </div>


      {/* Middle: Canvas Controls — hidden on very small screens */}
      <div className="hidden xs:flex sm:flex items-center gap-0.5 bg-neutral-900 border border-neutral-800 rounded-md p-0.5">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className="h-6 w-6 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center transition-colors"
        >
          <Undo2 className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          className="h-6 w-6 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center transition-colors"
        >
          <Redo2 className="h-3.5 w-3.5" />
        </button>
        <div className="h-3.5 w-px bg-neutral-800 mx-0.5" />
        <button
          onClick={onFitView}
          title="Fit View"
          className="h-6 w-6 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 flex items-center justify-center transition-colors"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Right: Validation, Simulation & Share */}
      <div className="flex items-center gap-1.5">
        {/* Rules Analysis */}
        <button
          onClick={onToggleAnalysis}
          className={`flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md border text-xs font-medium transition-all ${
            analysisOpen
              ? 'bg-neutral-800 text-white border-neutral-700'
              : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:bg-neutral-800 hover:text-white'
          }`}
          title="Rules Analysis"
        >
          <ShieldCheck className={`h-3.5 w-3.5 ${analysisOpen ? 'text-neutral-200' : 'text-neutral-400'}`} />
          <span className="hidden sm:inline">Rules Analysis</span>
          {totalIssues > 0 && (
            <span className="ml-0.5 px-1.5 py-0.2 rounded text-[10px] font-medium bg-neutral-800 text-neutral-300">
              {totalIssues}
            </span>
          )}
        </button>

        {/* Simulate */}
        <button
          onClick={onSimulate}
          title="Simulate request flow"
          className={`flex items-center gap-1.5 px-2 sm:px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
            isSimulating
              ? 'bg-amber-500/20 border border-amber-500/40 text-amber-300'
              : 'bg-white hover:bg-neutral-200 text-neutral-900 shadow-sm'
          }`}
        >
          <Play className={`h-3 w-3 ${isSimulating ? 'text-amber-300 fill-amber-300' : 'text-neutral-900 fill-neutral-900'}`} />
          <span className="hidden sm:inline">{isSimulating ? 'Simulating...' : 'Simulate'}</span>
        </button>

        {/* Share */}
        <button
          onClick={onOpenShare}
          title="Share"
          className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-md bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-medium transition-colors"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Share</span>
        </button>
      </div>
    </div>
  );
}
