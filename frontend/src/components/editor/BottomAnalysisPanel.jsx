import React, { useState } from 'react';
import {
  ShieldAlert,
  AlertCircle,
  Info,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Wrench,
  Eye,
  EyeOff,
  Check,
  RotateCcw,
  GraduationCap,
} from 'lucide-react';

export function BottomAnalysisPanel({
  isOpen,
  onToggle,
  findings = [],
  ignoredCount = 0,
  onRestoreIgnored,
  onSelectFindingNode,
  onDismissFinding,
  onApplyFix,
  onAskAi,
}) {
  const [filterSeverity, setFilterSeverity] = useState('all');

  const criticalCount = findings.filter((f) => f.severity === 'critical').length;
  const warningCount = findings.filter((f) => f.severity === 'warning').length;
  const infoCount = findings.filter((f) => f.severity === 'info').length;

  const filteredFindings = findings.filter((f) => {
    if (filterSeverity === 'all') return true;
    return f.severity === filterSeverity;
  });

  return (
    <div
      className={`w-full border-t border-neutral-800 bg-[#141414] transition-all duration-200 flex flex-col z-30 select-none shrink-0 overflow-hidden ${
        isOpen ? 'h-64 sm:h-56' : 'h-9'
      }`}
    >
      {/* Header bar / Toggle */}
      <div
        onClick={onToggle}
        className="h-9 px-3.5 flex items-center justify-between cursor-pointer hover:bg-white/[0.02] border-b border-neutral-800 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-neutral-300" />
            <span className="text-xs font-semibold text-white">
              Reliability Analysis
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-3 pl-3 border-l border-neutral-800 text-xs font-normal">
            <span className={`flex items-center gap-1.5 ${criticalCount > 0 ? 'text-red-400 font-medium' : 'text-neutral-500'}`}>
              {criticalCount} critical
            </span>
            <span className={`flex items-center gap-1.5 ${warningCount > 0 ? 'text-amber-400 font-medium' : 'text-neutral-500'}`}>
              {warningCount} warnings
            </span>
            {infoCount > 0 && (
              <span className="text-neutral-500">
                {infoCount} suggestions
              </span>
            )}
            {ignoredCount > 0 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onRestoreIgnored?.();
                }}
                className="flex items-center gap-1 px-2 py-0.5 rounded bg-neutral-800 hover:bg-neutral-700 text-[10px] text-neutral-300 transition-colors border border-neutral-700"
                title="Restore all ignored warnings"
              >
                <RotateCcw className="h-2.5 w-2.5 text-neutral-400" />
                <span>{ignoredCount} ignored (Restore)</span>
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-neutral-400">
          <span className="text-xs hidden sm:inline-block">
            {isOpen ? 'Minimize' : 'Inspect'}
          </span>
          {isOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
        </div>
      </div>

      {isOpen && (
        <div className="flex-1 flex flex-col sm:flex-row overflow-hidden">
          {/* Severity filter tabs */}
          <div className="flex flex-row sm:flex-col overflow-x-auto sm:overflow-x-visible gap-1 sm:gap-0 sm:w-40 border-b sm:border-b-0 sm:border-r border-neutral-800 p-1.5 sm:p-2 sm:space-y-1 bg-[#121212] shrink-0">
            <button
              onClick={() => setFilterSeverity('all')}
              className={`shrink-0 whitespace-nowrap sm:w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterSeverity === 'all'
                  ? 'bg-neutral-800 text-white'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
              }`}
            >
              <span>All</span>
              <span className="text-neutral-500">{findings.length}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('critical')}
              className={`shrink-0 whitespace-nowrap sm:w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterSeverity === 'critical'
                  ? 'bg-red-500/20 text-red-300'
                  : 'text-neutral-400 hover:text-red-300 hover:bg-neutral-800/50'
              }`}
            >
              <span>Critical</span>
              <span className="text-red-400">{criticalCount}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('warning')}
              className={`shrink-0 whitespace-nowrap sm:w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterSeverity === 'warning'
                  ? 'bg-amber-500/20 text-amber-300'
                  : 'text-neutral-400 hover:text-amber-300 hover:bg-neutral-800/50'
              }`}
            >
              <span>Warnings</span>
              <span className="text-amber-400">{warningCount}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('info')}
              className={`shrink-0 whitespace-nowrap sm:w-full flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filterSeverity === 'info'
                  ? 'bg-neutral-800 text-white'
                  : 'text-neutral-400 hover:text-white hover:bg-neutral-800/50'
              }`}
            >
              <span>Suggestions</span>
              <span className="text-neutral-500">{infoCount}</span>
            </button>
          </div>

          {/* Findings List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-[#141414]">
            {filteredFindings.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-neutral-400 gap-1.5 py-8">
                <CheckCircle2 className="h-5 w-5 text-emerald-400/80" />
                <p className="text-xs">No findings. Architecture satisfies reliability rules.</p>
              </div>
            ) : (
              filteredFindings.map((finding) => (
                <div
                  key={finding.id}
                  className="p-3 rounded-lg border border-neutral-800 bg-[#1a1a1a] hover:border-neutral-700 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5">
                        {finding.severity === 'critical' && (
                          <ShieldAlert className="h-4 w-4 text-red-400 shrink-0" />
                        )}
                        {finding.severity === 'warning' && (
                          <AlertCircle className="h-4 w-4 text-amber-400 shrink-0" />
                        )}
                        {finding.severity === 'info' && (
                          <Info className="h-4 w-4 text-neutral-400 shrink-0" />
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-medium text-white">
                            {finding.title}
                          </h4>
                          <span className="text-[10px] text-neutral-500">
                            {finding.ruleId}
                          </span>
                        </div>

                        <p className="text-xs text-neutral-400 mt-1 leading-relaxed">
                          {finding.explanation}
                        </p>

                        <div className="flex items-center gap-1.5 mt-2 text-xs text-neutral-400">
                          <span className="text-neutral-500 font-medium">Evidence:</span>
                          <span className="text-neutral-300">
                            {finding.evidence}
                          </span>
                        </div>

                        {/* Architectural Fix Box */}
                        <div className="flex items-start gap-2 mt-2.5 text-xs text-neutral-200 bg-black/50 border border-white/5 p-2.5 rounded-lg">
                          <div className="flex-1 leading-relaxed">
                            <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 mr-2">Topology Fix:</span>
                            <span className="text-neutral-300">{finding.suggestedFix}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {onApplyFix && (
                        <button
                          type="button"
                          onClick={() => onApplyFix(finding)}
                          className="px-3 py-1.5 rounded-lg bg-white text-neutral-950 hover:bg-neutral-200 text-xs font-semibold transition-colors flex items-center gap-1.5 shadow-sm primary-pill-btn cursor-pointer"
                          title="Apply recommended fix automatically"
                        >
                          <Check className="h-3.5 w-3.5 stroke-[2.5]" />
                          <span>Apply Fix</span>
                        </button>
                      )}

                      {onAskAi && (
                        <button
                          type="button"
                          onClick={() => onAskAi(finding)}
                          className="px-2.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/25 text-emerald-300 text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                          title="Ask AI Teacher to explain this warning"
                        >
                          <GraduationCap className="h-3.5 w-3.5" />
                          <span>Explain</span>
                        </button>
                      )}

                      {finding.relatedNodeIds && finding.relatedNodeIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => onSelectFindingNode(finding.relatedNodeIds[0])}
                          className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-300 hover:text-white text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                          title="Focus component on canvas"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Focus</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => onDismissFinding(finding.id)}
                        title="Ignore this warning"
                        className="px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-neutral-400 hover:text-white text-xs font-medium transition-colors flex items-center gap-1.5 cursor-pointer"
                      >
                        <EyeOff className="h-3.5 w-3.5 text-neutral-400" />
                        <span>Ignore</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
