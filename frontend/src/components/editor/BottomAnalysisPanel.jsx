import React, { useState } from 'react';
import {
  ShieldAlert,
  AlertTriangle,
  Info,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Wrench,
  Eye,
  XCircle,
} from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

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
      className={`border-t border-dark-800 bg-dark-950/95 backdrop-blur transition-all duration-200 flex flex-col z-30 select-none shadow-2xl ${
        isOpen ? 'h-64' : 'h-10'
      }`}
    >
      {/* Header bar / Toggle */}
      <div
        onClick={onToggle}
        className="h-10 px-4 flex items-center justify-between cursor-pointer hover:bg-dark-900 border-b border-dark-800/80 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <ShieldAlert className="h-4 w-4 text-accent-cyan" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-white">
              Deterministic Architecture Validation
            </span>
          </div>

          <div className="flex items-center gap-1.5 pl-3 border-l border-dark-800">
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
            {isOpen ? 'Click to minimize drawer' : 'Click to inspect findings'}
          </span>
          {isOpen ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
        </div>
      </div>

      {isOpen && (
        <div className="flex-1 flex overflow-hidden">
          {/* Severity filter tabs */}
          <div className="w-48 border-r border-dark-800 p-2 space-y-1 bg-dark-950">
            <button
              onClick={() => setFilterSeverity('all')}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                filterSeverity === 'all'
                  ? 'bg-dark-850 text-white font-semibold border border-dark-700'
                  : 'text-slate-400 hover:text-white hover:bg-dark-900'
              }`}
            >
              <span>All Findings</span>
              <span className="text-slate-500">{findings.length}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('critical')}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                filterSeverity === 'critical'
                  ? 'bg-accent-rose/15 text-accent-rose font-semibold border border-accent-rose/30'
                  : 'text-slate-400 hover:text-accent-rose hover:bg-dark-900'
              }`}
            >
              <span>Critical</span>
              <span className="text-accent-rose font-bold">{criticalCount}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('warning')}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                filterSeverity === 'warning'
                  ? 'bg-accent-amber/15 text-accent-amber font-semibold border border-accent-amber/30'
                  : 'text-slate-400 hover:text-accent-amber hover:bg-dark-900'
              }`}
            >
              <span>Warnings</span>
              <span className="text-accent-amber font-bold">{warningCount}</span>
            </button>

            <button
              onClick={() => setFilterSeverity('info')}
              className={`w-full flex items-center justify-between px-3 py-1.5 rounded text-xs font-mono transition-colors ${
                filterSeverity === 'info'
                  ? 'bg-accent-cyan/15 text-accent-cyan font-semibold border border-accent-cyan/30'
                  : 'text-slate-400 hover:text-accent-cyan hover:bg-dark-900'
              }`}
            >
              <span>Suggestions</span>
              <span className="text-accent-cyan font-bold">{infoCount}</span>
            </button>
          </div>

          {/* Findings List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {filteredFindings.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 gap-2">
                <CheckCircle2 className="h-8 w-8 text-accent-emerald" />
                <p className="text-xs font-mono">No findings in this category. System design satisfies reliability rules.</p>
              </div>
            ) : (
              filteredFindings.map((finding) => (
                <div
                  key={finding.id}
                  className="p-3.5 rounded-lg border border-dark-800 bg-dark-900/70 hover:border-dark-700 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="mt-0.5">
                        {finding.severity === 'critical' && (
                          <ShieldAlert className="h-4 w-4 text-accent-rose shrink-0" />
                        )}
                        {finding.severity === 'warning' && (
                          <AlertTriangle className="h-4 w-4 text-accent-amber shrink-0" />
                        )}
                        {finding.severity === 'info' && (
                          <Info className="h-4 w-4 text-accent-cyan shrink-0" />
                        )}
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs font-semibold text-white tracking-tight">
                            {finding.title}
                          </h4>
                          <span className="px-1.5 py-0.2 text-[10px] font-mono uppercase rounded bg-dark-800 border border-dark-700 text-slate-400">
                            {finding.ruleId}
                          </span>
                        </div>

                        <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                          {finding.explanation}
                        </p>

                        <div className="flex items-center gap-2 mt-2 text-[11px] font-mono text-slate-400">
                          <span className="text-slate-500">Evidence:</span>
                          <span className="text-slate-300 bg-dark-950 px-2 py-0.5 rounded border border-dark-800">
                            {finding.evidence}
                          </span>
                        </div>

                        <div className="flex items-center gap-2 mt-2 text-[11px] font-mono text-accent-cyan bg-accent-cyan/5 border border-accent-cyan/20 p-2 rounded">
                          <Wrench className="h-3.5 w-3.5 shrink-0" />
                          <span>Fix: {finding.suggestedFix}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {finding.relatedNodeIds && finding.relatedNodeIds.length > 0 && (
                        <Button
                          size="xs"
                          variant="secondary"
                          icon={Eye}
                          onClick={() => onSelectFindingNode(finding.relatedNodeIds[0])}
                        >
                          Focus Node
                        </Button>
                      )}
                      <button
                        onClick={() => onDismissFinding(finding.id)}
                        title="Dismiss for this session"
                        className="p-1 rounded text-slate-500 hover:text-slate-300 hover:bg-dark-800 transition-colors"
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
