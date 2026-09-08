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
    <div className="mx-4 my-2.5 px-3.5 py-1.5 rounded-full bg-chatgpt-card border border-chatgpt-border shadow-chatgpt flex items-center justify-between select-none z-30">
      {/* Left: Project title & Back */}
      <div className="flex items-center gap-2">
        <button
          onClick={onBackToDashboard}
          title="Back to Projects"
          className="h-7 w-7 rounded-full bg-white/[0.04] hover:bg-white/[0.1] flex items-center justify-center text-chatgpt-muted hover:text-white transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Architecture Title..."
            className="bg-transparent text-chatgpt-text font-medium text-xs hover:bg-white/[0.04] focus:bg-white/[0.06] px-2.5 py-1 rounded-full border border-transparent hover:border-white/10 focus:border-white/20 focus:outline-none transition-colors w-52"
          />

          {/* Autosave Status Pill */}
          <div className="flex items-center gap-1.5 text-xs font-mono pl-2 border-l border-white/[0.08]">
            {saveStatus === 'saved' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-chatgpt-green/15 border border-chatgpt-green/30 text-chatgpt-green text-[10px] font-medium">
                <CheckCircle2 className="h-2.5 w-2.5" />
                <span>Saved</span>
              </span>
            )}
            {saveStatus === 'saving' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] text-chatgpt-muted text-[10px]">
                <CloudUpload className="h-2.5 w-2.5 animate-pulse text-chatgpt-green" />
                <span>Saving...</span>
              </span>
            )}
            {saveStatus === 'unsaved' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/10 text-amber-300 text-[10px]">
                <span className="h-1 w-1 rounded-full bg-amber-400" />
                <span>Unsaved</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Middle: Canvas Controls */}
      <div className="flex items-center gap-0.5 bg-chatgpt-sidebar border border-white/[0.06] rounded-full p-0.5 px-1">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className="h-6 w-6 rounded-full text-chatgpt-muted hover:text-white hover:bg-white/[0.08] disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center transition-colors"
        >
          <Undo2 className="h-3 w-3" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          className="h-6 w-6 rounded-full text-chatgpt-muted hover:text-white hover:bg-white/[0.08] disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center transition-colors"
        >
          <Redo2 className="h-3 w-3" />
        </button>
        <div className="h-3 w-px bg-white/[0.08] mx-0.5" />
        <button
          onClick={onFitView}
          title="Fit View"
          className="h-6 w-6 rounded-full text-chatgpt-muted hover:text-white hover:bg-white/[0.08] flex items-center justify-center transition-colors"
        >
          <Maximize2 className="h-3 w-3" />
        </button>
      </div>

      {/* Right: Validation, Simulation & Share */}
      <div className="flex items-center gap-1.5">
        {/* Rules Analysis */}
        <button
          onClick={onToggleAnalysis}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-medium transition-all ${
            analysisOpen
              ? 'bg-chatgpt-card text-white border-chatgpt-green/40 shadow-sm'
              : 'bg-white/[0.04] border-white/[0.08] text-chatgpt-text hover:bg-white/[0.08]'
          }`}
        >
          <ShieldCheck className={`h-3.5 w-3.5 ${analysisOpen ? 'text-chatgpt-green' : 'text-chatgpt-muted'}`} />
          <span>Rules Analysis</span>
          {totalIssues > 0 && (
            <span
              className={`px-1.5 py-0.2 rounded-full text-[9px] font-mono ${
                analysisOpen
                  ? 'bg-chatgpt-green text-white font-medium'
                  : 'bg-white/[0.1] text-chatgpt-text'
              }`}
            >
              {totalIssues}
            </span>
          )}
        </button>

        {/* Simulate */}
        <button
          onClick={onSimulate}
          className={`flex items-center gap-1.5 px-3.5 py-1 rounded-full border text-xs font-medium transition-all ${
            isSimulating
              ? 'bg-chatgpt-green text-white border-chatgpt-green shadow-[0_0_12px_rgba(16,163,127,0.35)] animate-pulse'
              : 'bg-white/[0.04] border-white/[0.08] text-white hover:bg-white/[0.08] hover:border-chatgpt-green/30'
          }`}
        >
          <Play className={`h-3 w-3 ${isSimulating ? 'text-white fill-white' : 'text-chatgpt-green fill-chatgpt-green'}`} />
          <span>{isSimulating ? 'Simulating...' : 'Simulate'}</span>
        </button>

        {/* Share */}
        <button
          onClick={onOpenShare}
          className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-chatgpt-text text-xs font-medium transition-colors"
        >
          <Share2 className="h-3 w-3" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}
