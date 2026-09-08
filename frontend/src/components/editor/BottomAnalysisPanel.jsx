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
  XCircle,
} from 'lucide-react';
import { Badge } from '../ui/Badge';

export function BottomAnalysisPanel({
  isOpen,
  onToggle,
  findings = [],
  onSelectFindingNode,
  onDismissFinding,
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
      className={`mx-4 mb-2 rounded-2xl border border-white/[0.08] bg-surface-raised/95 shadow-card transition-all duration-200 flex flex-col z-30 select-none overflow-hidden ${
        isOpen ? 'h-60' : 'h-10'
      }`}
    >
      {/* Header bar / Toggle */}
      <div
        onClick={onToggle}
        className="h-10 px-4 flex items-center justify-between cursor-pointer hover:bg-white/[0.03] border-b border-white/[0.06] transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-xs font-mono font-medium uppercase tracking-wider text-slate-300">
              Rules Engine Analysis
            </span>
          </div>

          <div className="flex items-center gap-1.5 pl-3 border-l border-white/[0.08]">
            <Badge variant="critical" size="xs">
              {criticalCount} Critical
            </Badge>
            <Badge variant="warning" size="xs">
              {warningCount} Warnings
            </Badge>
            <Badge variant="info" size="xs">
              {infoCount} Info
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span className="font-mono text-[11px] hidden sm:inline-block">
            {isOpen ? 'Minimize drawer' : 'Inspect findings'}
          </span>
          {isOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
        </div>
      </div>

      {isOpen && (
        <div className="flex-1 flex overflow-hidden">
          {/* Severity filter tabs */}
          <div className="w-44 border-r border-white/[0.06] p-2 space-y-1 bg-surface-ground">
            <button
              onClick={() => setFilterSeverity('all')}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                filterSeverity === 'all'
                  ? 'bg-surface-card text-white font-medium border border-white/[0.08]'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <span>All</span>
              <span className="text-slate-500">{findings.length}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('critical')}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                filterSeverity === 'critical'
                  ? 'bg-soothe-rose/15 text-soothe-rose font-medium border border-soothe-rose/30'
                  : 'text-slate-400 hover:text-soothe-rose hover:bg-white/[0.04]'
              }`}
            >
              <span>Critical</span>
              <span className="text-soothe-rose">{criticalCount}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('warning')}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                filterSeverity === 'warning'
                  ? 'bg-soothe-amber/15 text-soothe-amber font-medium border border-soothe-amber/30'
                  : 'text-slate-400 hover:text-soothe-amber hover:bg-white/[0.04]'
              }`}
            >
              <span>Warnings</span>
              <span className="text-soothe-amber">{warningCount}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('info')}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl text-xs font-mono transition-colors ${
                filterSeverity === 'info'
                  ? 'bg-surface-card text-soothe-sky font-medium border border-white/[0.08]'
                  : 'text-slate-400 hover:text-soothe-sky hover:bg-white/[0.04]'
              }`}
            >
              <span>Suggestions</span>
              <span className="text-soothe-sky">{infoCount}</span>
            </button>
          </div>

          {/* Findings List */}
          <div className="flex-1 overflow-y-auto p-3 space-y-2.5">
            {filteredFindings.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-1.5">
                <CheckCircle2 className="h-6 w-6 text-soothe-emerald/80" />
                <p className="text-xs font-mono">No findings. Architecture satisfies reliability rules.</p>
              </div>
            ) : (
              filteredFindings.map((finding) => (
                <div
                  key={finding.id}
                  className="p-3 rounded-xl border border-white/[0.06] bg-surface-card hover:border-white/[0.12] transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <div className="mt-0.5">
                        {finding.severity === 'critical' && (
                          <ShieldAlert className="h-4 w-4 text-soothe-rose shrink-0" />
                        )}
                        {finding.severity === 'warning' && (
                          <AlertCircle className="h-4 w-4 text-soothe-amber shrink-0" />
                        )}
                        {finding.severity === 'info' && (
                          <Info className="h-4 w-4 text-slate-400 shrink-0" />
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-medium text-white">
                            {finding.title}
                          </h4>
                          <span className="px-2 py-0.5 text-[9px] font-mono uppercase rounded-full bg-white/[0.06] border border-white/[0.08] text-slate-400">
                            {finding.ruleId}
                          </span>
                        </div>

                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                          {finding.explanation}
                        </p>

                        <div className="flex items-center gap-2 mt-1.5 text-[10px] font-mono text-slate-400">
                          <span className="text-slate-500">Evidence:</span>
                          <span className="text-slate-300 bg-surface-ground px-2 py-0.5 rounded-full border border-white/[0.06]">
                            {finding.evidence}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mt-1.5 text-[10px] font-mono text-slate-300 bg-surface-ground border border-white/[0.06] p-2 rounded-xl">
                          <Wrench className="h-3 w-3 text-slate-400 shrink-0" />
                          <span>Suggested Fix: {finding.suggestedFix}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {finding.relatedNodeIds && finding.relatedNodeIds.length > 0 && (
                        <button
                          onClick={() => onSelectFindingNode(finding.relatedNodeIds[0])}
                          className="px-2.5 py-1 rounded-full bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] text-slate-300 hover:text-white text-xs font-medium transition-colors flex items-center gap-1"
                        >
                          <Eye className="h-3 w-3" />
                          <span>Focus</span>
                        </button>
                      )}
                      <button
                        onClick={() => onDismissFinding(finding.id)}
                        title="Dismiss"
                        className="h-6 w-6 rounded-full text-slate-500 hover:text-white hover:bg-white/[0.08] flex items-center justify-center transition-colors"
                      >
                        <XCircle className="h-3.5 w-3.5" />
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
