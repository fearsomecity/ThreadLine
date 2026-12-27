import React from 'react';
import { SphericalBallMark } from '../ui/SphericalBallMark';
import {
  Undo2,
  Redo2,
  Maximize2,
  Trash2,
  Share2,
  ShieldCheck,
  ArrowLeft,
  Cloud,
  Check,
  Save,
  BookOpen,
  Workflow,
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
  onAutoLayout,
  canAutoLayout = false,
  onClearCanvas,
  canClearCanvas = false,
  onOpenShare,
  onToggleAnalysis,
  analysisOpen,
  onToggleAiTeacher,
  aiTeacherOpen,
  issuesCount = { critical: 0, warning: 0, info: 0 },
  onBackToDashboard,
}) {
  const totalIssues = issuesCount.critical + issuesCount.warning + issuesCount.info;

  return (
    <div className="h-11 border-b border-neutral-800 bg-[#121212] px-2 sm:px-3.5 flex items-center justify-between gap-2 select-none z-30 shrink-0">
      {/* Left: Project title & Back */}
      <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
        <button
          onClick={onBackToDashboard}
          title="Back to Projects"
          className="h-7 w-7 rounded-md bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-white cursor-pointer toolbar-action-btn"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
        </button>

        <SphericalBallMark
          className="h-6 w-6 filter drop-shadow-sm transition-transform duration-200 hover:scale-105"
        />

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Architecture Title..."
            className="bg-transparent text-white font-medium text-xs hover:bg-white/5 focus:bg-white/10 px-2 py-1 rounded-md border border-transparent hover:border-neutral-700 focus:border-neutral-600 focus:outline-none transition-colors min-w-0 w-24 sm:w-44"
          />

          {/* Autosave Status / Cloud Save Button */}
          <div className="hidden sm:flex items-center gap-2 pl-3 text-xs border-l border-neutral-800">
            {saveStatus === 'saved' && (
              <span className="flex items-center gap-1.5 text-xs text-neutral-400" title="All changes saved to MongoDB Atlas">
                <Check className="h-3 w-3 text-neutral-500" />
                <span className="text-[11px] text-neutral-400">Saved</span>
              </span>
            )}
            {saveStatus === 'saving' && (
              <span className="flex items-center gap-1.5 text-xs text-neutral-400">
                <Cloud className="h-3 w-3 text-neutral-400 animate-pulse" />
                <span className="text-[11px] text-neutral-300">Saving...</span>
              </span>
            )}
            {saveStatus === 'unsaved' && (
              <button
                type="button"
                onClick={onSave}
                title="Click to save immediately to MongoDB Atlas"
                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 border border-white/15 text-neutral-200 hover:bg-white/15 text-[11px] font-medium cursor-pointer tactile-btn"
              >
                <Save className="h-3 w-3 text-neutral-300" />
                <span>Save</span>
              </button>
            )}
            {saveStatus === 'error' && (
              <button
                type="button"
                onClick={onSave}
                title="Saved locally in browser. Click to retry saving to MongoDB Atlas."
                className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-amber-500/15 border border-amber-500/30 text-amber-300 hover:bg-amber-500/25 text-[11px] font-medium cursor-pointer tactile-btn"
              >
                <Save className="h-3 w-3 text-amber-300" />
                <span>Saved Locally (Retry)</span>
              </button>
            )}
          </div>
        </div>
      </div>


      {/* Middle: Canvas Controls — hidden on phones */}
      <div className="hidden sm:flex items-center gap-0.5 bg-neutral-900/90 border border-neutral-800 rounded-md p-0.5 shadow-inner shrink-0">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className="h-6 w-6 rounded text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center toolbar-action-btn"
        >
          <Undo2 className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          className="h-6 w-6 rounded text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center toolbar-action-btn"
        >
          <Redo2 className="h-3.5 w-3.5" />
        </button>
        <div className="h-3.5 w-px bg-neutral-800 mx-0.5" />
        <button
          onClick={onFitView}
          title="Fit View"
          aria-label="Fit view"
          className="h-6 w-6 rounded text-neutral-400 hover:text-white flex items-center justify-center toolbar-action-btn"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={onAutoLayout}
          disabled={!canAutoLayout}
          title="Auto layout"
          aria-label="Auto layout"
          className="h-6 w-6 rounded text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 flex items-center justify-center toolbar-action-btn"
        >
          <Workflow className="h-3.5 w-3.5" />
        </button>
        <div className="h-3.5 w-px bg-neutral-800 mx-0.5" />
        <button
          type="button"
          onClick={onClearCanvas}
          disabled={!canClearCanvas}
          title="Clear Canvas"
          aria-label="Clear canvas"
          className="h-6 w-6 rounded text-neutral-400 hover:text-rose-400 disabled:opacity-30 disabled:hover:text-neutral-400 flex items-center justify-center toolbar-action-btn"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Right: Analysis, Tutor & Share */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onToggleAnalysis}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium cursor-pointer tactile-btn transition-colors ${
            analysisOpen
              ? 'bg-neutral-800 text-white border-neutral-700'
              : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-800'
          }`}
          title="Toggle rules analysis"
        >
          <ShieldCheck className={`h-3.5 w-3.5 ${analysisOpen ? 'text-neutral-200' : 'text-neutral-500'}`} />
          <span className="hidden sm:inline">Analysis</span>
          {totalIssues > 0 && (
            <span className="ml-0.5 px-1.5 py-0.2 rounded text-[10px] font-medium bg-neutral-800 text-neutral-300 border border-white/5">
              {totalIssues}
            </span>
          )}
        </button>
        {onToggleAiTeacher && (
          <button
            onClick={onToggleAiTeacher}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium cursor-pointer tactile-btn transition-colors ${
              aiTeacherOpen
                ? 'bg-neutral-800 text-white border-neutral-700'
                : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white hover:bg-neutral-800'
            }`}
            title="Open the architecture tutor"
          >
            <BookOpen className={`h-3.5 w-3.5 ${aiTeacherOpen ? 'text-neutral-200' : 'text-neutral-500'}`} />
            <span className="hidden sm:inline">Tutor</span>
          </button>
        )}
        {/* Share */}
        <button
          onClick={onOpenShare}
          title="Share"
          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-medium cursor-pointer toolbar-action-btn"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Share</span>
        </button>
      </div>
    </div>
  );
}
