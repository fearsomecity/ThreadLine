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
      className={`mx-4 mb-2.5 rounded-2xl border border-chatgpt-border bg-chatgpt-sidebar shadow-chatgpt transition-all duration-200 flex flex-col z-30 select-none overflow-hidden ${
        isOpen ? 'h-56' : 'h-9'
      }`}
    >
      {/* Header bar / Toggle */}
      <div
        onClick={onToggle}
        className="h-9 px-3.5 flex items-center justify-between cursor-pointer hover:bg-white/[0.03] border-b border-chatgpt-border transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <ShieldAlert className="h-3.5 w-3.5 text-chatgpt-muted" />
            <span className="text-[11px] font-mono font-medium uppercase tracking-wider text-chatgpt-text">
              Rules Engine Analysis
            </span>
          </div>

          <div className="flex items-center gap-1.5 pl-3 border-l border-chatgpt-border">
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

        <div className="flex items-center gap-2 text-xs text-chatgpt-dimmed">
          <span className="font-mono text-[10px] hidden sm:inline-block">
            {isOpen ? 'Minimize' : 'Inspect'}
          </span>
          {isOpen ? <ChevronDown className="h-3.5 w-3.5" /> : <ChevronUp className="h-3.5 w-3.5" />}
        </div>
      </div>

      {isOpen && (
        <div className="flex-1 flex overflow-hidden">
          {/* Severity filter tabs */}
          <div className="w-40 border-r border-chatgpt-border p-2 space-y-1 bg-chatgpt-main">
            <button
              onClick={() => setFilterSeverity('all')}
              className={`w-full flex items-center justify-between px-2.5 py-1 rounded-xl text-xs font-mono transition-colors ${
                filterSeverity === 'all'
                  ? 'bg-chatgpt-card text-white font-medium border border-white/[0.08]'
                  : 'text-chatgpt-muted hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <span>All</span>
              <span className="text-chatgpt-dimmed">{findings.length}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('critical')}
              className={`w-full flex items-center justify-between px-2.5 py-1 rounded-xl text-xs font-mono transition-colors ${
                filterSeverity === 'critical'
                  ? 'bg-red-400/10 text-red-300 font-medium border border-red-400/25'
                  : 'text-chatgpt-muted hover:text-red-300 hover:bg-white/[0.04]'
              }`}
            >
              <span>Critical</span>
              <span className="text-red-400">{criticalCount}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('warning')}
              className={`w-full flex items-center justify-between px-2.5 py-1 rounded-xl text-xs font-mono transition-colors ${
                filterSeverity === 'warning'
                  ? 'bg-amber-400/10 text-amber-300 font-medium border border-amber-400/25'
                  : 'text-chatgpt-muted hover:text-amber-300 hover:bg-white/[0.04]'
              }`}
            >
              <span>Warnings</span>
              <span className="text-amber-400">{warningCount}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('info')}
              className={`w-full flex items-center justify-between px-2.5 py-1 rounded-xl text-xs font-mono transition-colors ${
                filterSeverity === 'info'
                  ? 'bg-chatgpt-card text-white font-medium border border-white/[0.08]'
                  : 'text-chatgpt-muted hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              <span>Suggestions</span>
              <span className="text-chatgpt-muted">{infoCount}</span>
            </button>
          </div>

          {/* Findings List */}
          <div className="flex-1 overflow-y-auto p-2.5 space-y-2">
            {filteredFindings.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-chatgpt-dimmed gap-1.5">
                <CheckCircle2 className="h-5 w-5 text-emerald-400/80" />
                <p className="text-xs font-mono">No findings. Architecture satisfies reliability rules.</p>
              </div>
            ) : (
              filteredFindings.map((finding) => (
                <div
                  key={finding.id}
                  className="p-2.5 rounded-xl border border-chatgpt-border bg-chatgpt-card hover:border-white/15 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2">
                      <div className="mt-0.5">
                        {finding.severity === 'critical' && (
                          <ShieldAlert className="h-3.5 w-3.5 text-red-400 shrink-0" />
                        )}
                        {finding.severity === 'warning' && (
                          <AlertCircle className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                        )}
                        {finding.severity === 'info' && (
                          <Info className="h-3.5 w-3.5 text-chatgpt-muted shrink-0" />
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-medium text-chatgpt-text">
                            {finding.title}
                          </h4>
                          <span className="px-1.5 py-0.2 text-[8px] font-mono uppercase rounded-full bg-white/[0.06] border border-white/[0.08] text-chatgpt-muted">
                            {finding.ruleId}
                          </span>
                        </div>

                        <p className="text-xs text-chatgpt-muted mt-0.5 leading-relaxed">
                          {finding.explanation}
                        </p>

                        <div className="flex items-center gap-1.5 mt-1 text-[9px] font-mono text-chatgpt-dimmed">
                          <span>Evidence:</span>
                          <span className="text-chatgpt-text bg-chatgpt-sidebar px-1.5 py-0.2 rounded-full border border-chatgpt-border">
                            {finding.evidence}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 mt-1 text-[9px] font-mono text-chatgpt-text bg-chatgpt-sidebar border border-chatgpt-border p-1.5 rounded-xl">
                          <Wrench className="h-3 w-3 text-chatgpt-muted shrink-0" />
                          <span>Fix: {finding.suggestedFix}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      {finding.relatedNodeIds && finding.relatedNodeIds.length > 0 && (
                        <button
                          onClick={() => onSelectFindingNode(finding.relatedNodeIds[0])}
                          className="px-2 py-0.5 rounded-full bg-white/[0.06] hover:bg-white/[0.1] border border-chatgpt-border text-chatgpt-text text-[11px] font-medium transition-colors flex items-center gap-1"
                        >
                          <Eye className="h-3 w-3" />
                          <span>Focus</span>
                        </button>
                      )}
                      <button
                        onClick={() => onDismissFinding(finding.id)}
                        title="Dismiss"
                        className="h-5 w-5 rounded-full text-chatgpt-dimmed hover:text-white hover:bg-white/[0.08] flex items-center justify-center transition-colors"
                      >
                        <XCircle className="h-3 w-3" />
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
