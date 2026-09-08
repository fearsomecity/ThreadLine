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
  saveStatus = 'saved', // 'saved' | 'saving' | 'unsaved'
  onSave,
  onUndo,
  onRedo,
  canUndo = true,
  canRedo = false,
  onFitView,
  onOpenShare,
  onToggleAnalysis,
  analysisOpen,
  issuesCount = { critical: 1, warning: 1, info: 1 },
  onSimulate,
  isSimulating = false,
  onBackToDashboard,
}) {
  const totalIssues = issuesCount.critical + issuesCount.warning + issuesCount.info;

  return (
    <div className="h-14 border-b border-dark-800 bg-dark-950/95 backdrop-blur px-4 flex items-center justify-between select-none z-30">
      {/* Left section: Project title & Back */}
      <div className="flex items-center gap-3">
        <button
          onClick={onBackToDashboard}
          title="Back to Projects"
          className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2">
          <input
            type="text"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            placeholder="Architecture Title..."
            className="bg-transparent text-white font-semibold text-sm hover:bg-dark-900 focus:bg-dark-900 px-2 py-1 rounded border border-transparent hover:border-dark-700 focus:border-brand-500 focus:outline-none transition-colors w-64"
          />

          {/* Autosave Status */}
          <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 pl-2 border-l border-dark-800">
            {saveStatus === 'saved' && (
              <span className="flex items-center gap-1 text-accent-emerald text-[11px]">
                <CheckCircle2 className="h-3 w-3" />
                <span>Saved</span>
              </span>
            )}
            {saveStatus === 'saving' && (
              <span className="flex items-center gap-1 text-accent-cyan text-[11px] animate-pulse">
                <CloudUpload className="h-3 w-3" />
                <span>Saving...</span>
              </span>
            )}
            {saveStatus === 'unsaved' && (
              <span className="flex items-center gap-1 text-accent-amber text-[11px]">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-amber animate-ping" />
                <span>Unsaved</span>
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Middle: Canvas Controls (Undo, Redo, Zoom) */}
      <div className="flex items-center gap-1 bg-dark-900 border border-dark-800 rounded-lg p-1">
        <button
          onClick={onUndo}
          disabled={!canUndo}
          title="Undo (Ctrl+Z)"
          className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-dark-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <Undo2 className="h-3.5 w-3.5" />
        </button>
        <button
          onClick={onRedo}
          disabled={!canRedo}
          title="Redo (Ctrl+Y)"
          className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-dark-800 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
        >
          <Redo2 className="h-3.5 w-3.5" />
        </button>
        <div className="h-4 w-px bg-dark-800 mx-1" />
        <button
          onClick={onFitView}
          title="Fit View"
          className="p-1.5 rounded text-slate-400 hover:text-white hover:bg-dark-800 transition-colors"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Right: Validation, Simulation & Share */}
      <div className="flex items-center gap-2">
        {/* Validate Rules Engine Button */}
        <button
          onClick={onToggleAnalysis}
          className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${
            analysisOpen
              ? 'bg-dark-800 border-slate-500 text-white shadow-glow'
              : 'bg-dark-900 border-dark-700 text-slate-300 hover:border-slate-500 hover:text-white'
          }`}
        >
          <ShieldCheck className="h-3.5 w-3.5 text-accent-cyan" />
          <span>Rules Analysis</span>
          {totalIssues > 0 && (
            <Badge
              variant={issuesCount.critical > 0 ? 'critical' : 'warning'}
              size="xs"
            >
              {totalIssues}
            </Badge>
          )}
        </button>

        {/* Request Flow Simulation */}
        <Button
          size="sm"
          variant={isSimulating ? 'accent' : 'secondary'}
          icon={Play}
          onClick={onSimulate}
          className={isSimulating ? 'animate-pulse' : ''}
        >
          {isSimulating ? 'Simulating Traffic...' : 'Simulate Request'}
        </Button>

        {/* Share Button */}
        <Button
          size="sm"
          variant="secondary"
          icon={Share2}
          onClick={onOpenShare}
        >
          Share
        </Button>
      </div>
    </div>
  );
}
