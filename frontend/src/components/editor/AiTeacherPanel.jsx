import React, { useState, useRef, useEffect } from 'react';
import {
  Send,
  X,
  Trash2,
  Loader2,
  Wand2,
  Check,
  AlertTriangle,
  ShieldAlert,
  TrendingUp,
  BookOpen,
  Compass,
  Copy,
  Undo2,
  ChevronDown,
  Crosshair,
  Gauge,
  Wrench,
  Paperclip,
  ImagePlus,
} from 'lucide-react';
import { aiApi } from '../../services/aiApi';

const MAX_ATTACHMENTS = 3;
const MAX_RAW_FILE_BYTES = 10 * 1024 * 1024;
const MAX_ENCODED_BYTES = 2 * 1024 * 1024;
const MAX_IMAGE_DIM = 1280;
const ALLOWED_IMAGE_TYPES = new Set(['image/png', 'image/jpeg', 'image/webp']);

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Could not read the selected image.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(dataUrl) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Invalid or corrupted image file.'));
    img.src = dataUrl;
  });
}

async function prepareImageAttachment(file) {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    throw new Error('Only PNG, JPEG, and WebP images are supported.');
  }
  if (file.size === 0 || file.size > MAX_RAW_FILE_BYTES) {
    throw new Error('Each image must be smaller than 10 MB.');
  }

  const originalDataUrl = await readFileAsDataUrl(file);
  const img = await loadImage(originalDataUrl);

  const longestSide = Math.max(img.naturalWidth || img.width, img.naturalHeight || img.height);
  const needsResize = longestSide > MAX_IMAGE_DIM;
  const keepOriginalPng = file.type === 'image/png' && !needsResize && file.size <= 450 * 1024;

  let finalDataUrl = originalDataUrl;
  let finalMime = file.type;

  if (!keepOriginalPng) {
    const scale = needsResize ? MAX_IMAGE_DIM / longestSide : 1;
    const width = Math.max(1, Math.round((img.naturalWidth || img.width) * scale));
    const height = Math.max(1, Math.round((img.naturalHeight || img.height) * scale));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.drawImage(img, 0, 0, width, height);
      finalMime = file.type === 'image/png' ? 'image/webp' : file.type;
      let candidate = canvas.toDataURL(finalMime, 0.84);
      if (!candidate.startsWith(`data:${finalMime};base64,`)) {
        finalMime = 'image/jpeg';
        candidate = canvas.toDataURL(finalMime, 0.84);
      }
      finalDataUrl = candidate;
    }
  }

  const commaIdx = finalDataUrl.indexOf(',');
  const base64 = commaIdx >= 0 ? finalDataUrl.slice(commaIdx + 1) : finalDataUrl;
  const approxBytes = Math.ceil((base64.length * 3) / 4);
  if (approxBytes > MAX_ENCODED_BYTES) {
    throw new Error('Image is still over 2 MB after compression. Try a smaller screenshot.');
  }

  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: (file.name || 'screenshot.png').slice(0, 80),
    mimeType: finalMime,
    data: base64,
    previewUrl: finalDataUrl,
  };
}

const MODES = [
  { id: 'architect', label: 'Design', icon: Compass, placeholder: 'Describe a system or request a canvas change...' },
  { id: 'audit', label: 'Audit', icon: ShieldAlert, placeholder: 'What should I review? Security, reliability, or failure risks...' },
  { id: 'scale', label: 'Scale', icon: TrendingUp, placeholder: 'What traffic or growth should this system handle?' },
  { id: 'tutor', label: 'Tutor', icon: BookOpen, placeholder: 'Ask a question about this architecture...' },
];

const SCALES = [
  { id: '1k', label: '1K' },
  { id: '100k', label: '100K' },
  { id: '1m', label: '1M+' },
];

const THINKING_STEPS = {
  architect: ['Reading canvas topology…', 'Selecting optimal primitives…', 'Auto-laying out graph & edges…'],
  audit: ['Inspecting failure domains…', 'Scanning security boundaries…', 'Ranking risks & fixes…'],
  scale: ['Modeling peak RPS & storage…', 'Locating primary bottleneck…', 'Sizing replicas & cost range…'],
  tutor: ['Reviewing your diagram…', 'Drafting clear explanation…', 'Preparing follow-up paths…'],
};

const SCORE_TONE = (score) => {
  if (score >= 80) return { text: 'text-emerald-400', bar: 'bg-emerald-400' };
  if (score >= 55) return { text: 'text-amber-400', bar: 'bg-amber-400' };
  return { text: 'text-rose-400', bar: 'bg-rose-400' };
};

const CATEGORY_STYLE = {
  security: 'bg-rose-500/10 text-rose-300 border-rose-500/25',
  reliability: 'bg-amber-500/10 text-amber-300 border-amber-500/25',
  scalability: 'bg-sky-500/10 text-sky-300 border-sky-500/25',
  cost: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/25',
  observability: 'bg-purple-500/10 text-purple-300 border-purple-500/25',
  architecture: 'bg-neutral-800 text-neutral-300 border-neutral-700',
};

function renderInline(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={i} className="font-semibold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={i}
          className="px-1 py-0.5 rounded bg-black/50 border border-white/10 font-mono text-[10px] text-sky-200"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ content }) {
  const lines = String(content || '').split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) return <div key={idx} className="h-1" />;

        if (/^[-*•]\s+/.test(line)) {
          return (
            <div key={idx} className="flex items-start gap-2 pl-0.5">
              <span className="mt-1.5 h-1 w-1 rounded-full bg-neutral-400 shrink-0" />
              <span className="flex-1">{renderInline(line.replace(/^[-*•]\s+/, ''))}</span>
            </div>
          );
        }

        if (/^\d+\.\s+/.test(line)) {
          const match = line.match(/^(\d+\.)\s+(.*)$/);
          return (
            <div key={idx} className="flex items-start gap-1.5 pl-0.5">
              <span className="font-mono text-[10px] text-neutral-400 mt-0.5 shrink-0">{match[1]}</span>
              <span className="flex-1">{renderInline(match[2])}</span>
            </div>
          );
        }

        return <p key={idx}>{renderInline(line)}</p>;
      })}
    </div>
  );
}

function StreamingFormattedMessage({ content }) {
  const text = String(content || '');
  const [visibleLength, setVisibleLength] = useState(0);

  useEffect(() => {
    setVisibleLength(0);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisibleLength(text.length);
      return undefined;
    }

    let currentLength = 0;
    const timer = window.setInterval(() => {
      if (currentLength >= text.length) {
        window.clearInterval(timer);
        return;
      }

      const remaining = text.slice(currentLength);
      const chunk = remaining.match(/^(?:\s+)?(?:[-*•]\s+|\d+\.\s+|\*\*[^*]+\*\*|`[^`]+`|[^\s]+)/)?.[0];
      currentLength = Math.min(text.length, currentLength + (chunk?.length || 1));
      setVisibleLength(currentLength);
    }, 30);

    return () => window.clearInterval(timer);
  }, [text]);

  return <FormattedMessage content={text.slice(0, visibleLength)} />;
}

function Scorecard({ score }) {
  if (!score) return null;
  const overallTone = SCORE_TONE(score.overall);
  const metrics = [
    { key: 'reliability', label: 'Reliability', value: score.reliability },
    { key: 'security', label: 'Security', value: score.security },
    { key: 'scalability', label: 'Scale', value: score.scalability },
    { key: 'cost', label: 'Cost', value: score.cost },
  ];

  return (
    <div className="mt-2.5 p-2.5 rounded-lg bg-black/45 border border-white/[0.08] space-y-2 select-none">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1">
          <Gauge className="h-3 w-3 text-neutral-400" />
          Health Score
        </span>
        <span className={`text-xs font-mono font-semibold ${overallTone.text}`}>
          {score.overall}/100
        </span>
      </div>
      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5">
        {metrics.map((m) => {
          const tone = SCORE_TONE(m.value);
          return (
            <div key={m.key} className="space-y-0.5">
              <div className="flex items-center justify-between text-[10px]">
                <span className="text-neutral-400">{m.label}</span>
                <span className="font-mono text-neutral-200">{m.value}</span>
              </div>
              <div className="h-1 rounded-full bg-white/[0.08] overflow-hidden">
                <div
                  className={`h-full rounded-full ${tone.bar} transition-all duration-500`}
                  style={{ width: `${m.value}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CapacityCard({ estimate, scaleTarget }) {
  if (!estimate) return null;
  return (
    <div className="mt-2.5 p-2.5 rounded-lg bg-black/45 border border-white/[0.08] select-none">
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400">
          Capacity Estimate
        </span>
        <span className="text-[10px] font-mono text-sky-300 uppercase">
          {scaleTarget} dau
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-[10px]">
        {estimate.rps && (
          <div className="p-1.5 rounded bg-white/[0.03] border border-white/[0.06]">
            <div className="text-neutral-500">Traffic</div>
            <div className="text-neutral-200 font-medium mt-0.5 truncate" title={estimate.rps}>
              {estimate.rps}
            </div>
          </div>
        )}
        {estimate.storage && (
          <div className="p-1.5 rounded bg-white/[0.03] border border-white/[0.06]">
            <div className="text-neutral-500">Storage</div>
            <div className="text-neutral-200 font-medium mt-0.5 truncate" title={estimate.storage}>
              {estimate.storage}
            </div>
          </div>
        )}
        {estimate.monthlyCost && (
          <div className="p-1.5 rounded bg-white/[0.03] border border-white/[0.06]">
            <div className="text-neutral-500">Est. Cost</div>
            <div className="text-emerald-300 font-medium mt-0.5 truncate" title={estimate.monthlyCost}>
              {estimate.monthlyCost}
            </div>
          </div>
        )}
      </div>
      {estimate.bottleneck && (
        <div className="mt-1.5 pt-1.5 border-t border-white/[0.06] text-[10px] text-neutral-400">
          Bottleneck: <span className="text-amber-300 font-medium">{estimate.bottleneck}</span>
        </div>
      )}
    </div>
  );
}

function TradeoffsAccordion({ tradeoffs }) {
  const [open, setOpen] = useState(false);
  if (!Array.isArray(tradeoffs) || tradeoffs.length === 0) return null;

  return (
    <div className="mt-2.5 rounded-lg border border-white/[0.08] bg-black/35 overflow-hidden select-none">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-full px-2.5 py-2 flex items-center justify-between text-[10px] font-mono uppercase tracking-wider text-neutral-300 hover:bg-white/[0.04] transition-colors cursor-pointer"
      >
        <span>Engineering Trade-offs ({tradeoffs.length})</span>
        <ChevronDown className={`h-3.5 w-3.5 text-neutral-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="px-2.5 pb-2.5 space-y-2 border-t border-white/[0.06] pt-2 text-[11px]">
          {tradeoffs.map((t, idx) => (
            <div key={idx} className="space-y-0.5">
              <div className="font-semibold text-white">{t.decision}</div>
              {t.pros && <div className="text-emerald-300/90">+ {t.pros}</div>}
              {t.cons && <div className="text-rose-300/90">- {t.cons}</div>}
              {t.alternative && <div className="text-neutral-400">Alt: {t.alternative}</div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const INITIAL_MESSAGE = {
  role: 'assistant',
  content: 'Describe the system you are designing, ask for a review, or ask how a component works.',
};

export function AiTeacherPanel({
  isOpen,
  onClose,
  projectName,
  nodes,
  edges,
  findings,
  selectedNode,
  pendingPrompt,
  onClearPendingPrompt,
  onApplyArchitecture,
  onFocusNode,
  onUndoAiApply,
  canUndoAi = false,
}) {
  const [mode, setMode] = useState('architect');
  const [scaleTarget, setScaleTarget] = useState('100k');
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [attachments, setAttachments] = useState([]);
  const [isDraggingFiles, setIsDraggingFiles] = useState(false);
  const [loading, setLoading] = useState(false);
  const [thinkingIdx, setThinkingIdx] = useState(0);
  const [error, setError] = useState('');
  const [appliedMsgIdx, setAppliedMsgIdx] = useState(null);
  const [copiedMsgIdx, setCopiedMsgIdx] = useState(null);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  useEffect(() => {
    if (!loading) {
      setThinkingIdx(0);
      return undefined;
    }
    const timer = window.setInterval(() => {
      setThinkingIdx((prev) => (prev + 1) % 3);
    }, 1500);
    return () => window.clearInterval(timer);
  }, [loading]);

  const handleAddFiles = async (fileList) => {
    const files = Array.from(fileList || []).filter(Boolean);
    if (files.length === 0) return;

    const remaining = MAX_ATTACHMENTS - attachments.length;
    if (remaining <= 0) {
      setError(`You can attach up to ${MAX_ATTACHMENTS} images per message.`);
      return;
    }

    setError('');
    const prepared = [];
    for (const file of files.slice(0, remaining)) {
      try {
        prepared.push(await prepareImageAttachment(file));
      } catch (err) {
        setError(err.message || 'Could not attach image.');
      }
    }
    if (prepared.length > 0) {
      setAttachments((prev) => [...prev, ...prepared].slice(0, MAX_ATTACHMENTS));
    }
    if (files.length > remaining) {
      setError(`Only the first ${remaining} image(s) were added (max ${MAX_ATTACHMENTS} per message).`);
    }
  };

  const handleRemoveAttachment = (id) => {
    setAttachments((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePaste = (e) => {
    const items = Array.from(e.clipboardData?.items || []);
    const imageFiles = items
      .filter((item) => item.kind === 'file' && item.type.startsWith('image/'))
      .map((item) => item.getAsFile())
      .filter(Boolean);
    if (imageFiles.length > 0) {
      e.preventDefault();
      handleAddFiles(imageFiles);
    }
  };

  const handleDragOver = (e) => {
    if (Array.from(e.dataTransfer?.types || []).includes('Files')) {
      e.preventDefault();
      setIsDraggingFiles(true);
    }
  };

  const handleDragLeave = (e) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDraggingFiles(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDraggingFiles(false);
    if (e.dataTransfer?.files?.length) {
      handleAddFiles(e.dataTransfer.files);
    }
  };

  const askQuestion = async (text, overrideMode, includePendingAttachments = false) => {
    const trimmed = (text || '').trim();
    const pendingFiles = includePendingAttachments ? attachments : [];
    if ((!trimmed && pendingFiles.length === 0) || loading) return;

    const activeMode = overrideMode || mode;
    if (overrideMode && overrideMode !== mode) setMode(overrideMode);

    const displayPrompt =
      trimmed || `Analyze ${pendingFiles.length === 1 ? 'this image' : `these ${pendingFiles.length} images`}`;
    const userMsg = {
      role: 'user',
      content: displayPrompt,
      mode: activeMode,
      images: pendingFiles.map(({ id, name, previewUrl }) => ({ id, name, previewUrl })),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    if (includePendingAttachments) setAttachments([]);
    setError('');
    setLoading(true);

    if (inputRef.current) inputRef.current.style.height = 'auto';

    try {
      const result = await aiApi.teach({
        question: trimmed,
        projectName,
        nodes,
        edges,
        findings,
        selectedNode,
        history: messages.slice(1).map(({ role, content }) => ({ role, content })),
        attachments: pendingFiles,
        mode: activeMode,
        scaleTarget,
      });
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          animate: true,
          mode: result.mode,
          scaleTarget: result.scaleTarget,
          content: result.reply,
          actionType: result.actionType,
          nodes: result.nodes,
          edges: result.edges,
          diff: result.diff,
          score: result.score,
          capacityEstimate: result.capacityEstimate,
          flawsFound: result.flawsFound,
          tradeoffs: result.tradeoffs,
          followUps: result.followUps,
        },
      ]);
    } catch (err) {
      setError(err.message || 'Could not reach Threadline AI.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && pendingPrompt) {
      askQuestion(pendingPrompt, 'tutor');
      onClearPendingPrompt?.();
    }
  }, [isOpen, pendingPrompt]);

  if (!isOpen) return null;

  const nodeLabelMap = new Map(nodes.map((n) => [n.id, n.data?.label || n.id]));
  const activeModeMeta = MODES.find((m) => m.id === mode) || MODES[0];

  const getQuickPrompts = () => {
    if (mode === 'audit') {
      return nodes.length > 0
        ? ['Review security and reliability', 'Show me the critical risks']
        : ['What should a zero-trust API include?'];
    }
    if (mode === 'scale') {
      return nodes.length > 0
        ? ['Estimate current capacity', 'Find the main bottleneck']
        : ['Estimate capacity for a video platform'];
    }
    if (mode === 'tutor') {
      return [
        ...(selectedNode ? [`Explain "${selectedNode.data?.label || 'this node'}" simply`] : []),
        ...(nodes.length > 0 ? ['Explain the request flow'] : ['When should I use Kafka over RabbitMQ?']),
      ];
    }
    return [
      ...(nodes.length === 0
        ? ['Design a three-tier web app', 'Add a Redis cache']
        : ['Add a Redis cache', 'Add Kafka and a background worker']),
    ];
  };

  const handleClear = () => {
    setMessages([INITIAL_MESSAGE]);
    setAttachments([]);
    setAppliedMsgIdx(null);
    setError('');
  };

  const handleCopy = async (idx, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMsgIdx(idx);
      setTimeout(() => setCopiedMsgIdx(null), 1500);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleApplyToCanvas = (idx, newNodes, newEdges, actionType) => {
    onApplyArchitecture?.(newNodes, newEdges, actionType);
    setAppliedMsgIdx(idx);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      askQuestion(input, undefined, true);
    }
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 110)}px`;
  };

  return (
    <aside
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className="absolute inset-y-0 right-0 h-full w-full sm:relative sm:w-[410px] border-l border-neutral-800 bg-[#121316] flex flex-col z-30 shrink-0 select-text shadow-2xl sm:shadow-none"
    >
      {isDraggingFiles && (
        <div className="absolute inset-0 z-50 bg-[#0d0d0d]/85 backdrop-blur-sm border-2 border-dashed border-sky-400/70 m-2 rounded-2xl flex flex-col items-center justify-center gap-2 pointer-events-none select-none">
          <ImagePlus className="h-7 w-7 text-sky-300" />
          <span className="text-xs font-semibold text-white">Drop images to attach</span>
          <span className="text-[10px] text-neutral-400">PNG, JPEG, or WebP · up to {MAX_ATTACHMENTS}</span>
        </div>
      )}
      {/* Header */}
      <div className="h-10 border-b border-neutral-800 px-3 flex items-center justify-between shrink-0 select-none bg-[#101114]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-medium text-neutral-200 truncate">Architecture assistant</span>
        </div>

        <div className="flex items-center gap-1">
          {canUndoAi && onUndoAiApply && (
            <button
              type="button"
              onClick={() => {
                onUndoAiApply();
                setAppliedMsgIdx(null);
              }}
              title="Undo last AI canvas change"
              className="h-6 px-1.5 rounded text-[10px] font-medium text-neutral-300 hover:text-white hover:bg-neutral-800 flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Undo2 className="h-3 w-3" />
              <span>Undo</span>
            </button>
          )}
          <button
            type="button"
            onClick={handleClear}
            title="Clear chat"
            className="h-6 w-6 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            title="Close AI panel"
            className="h-6 w-6 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Mode Switcher + Scale Target */}
      <div className="px-2.5 py-2 border-b border-neutral-800 bg-[#101114] space-y-2 shrink-0 select-none">
        <div className="grid grid-cols-4 border-b border-neutral-800">
          {MODES.map((item) => {
            const Icon = item.icon;
            const active = mode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setMode(item.id)}
                className={`flex items-center justify-center gap-1 py-2 border-b-2 text-[11px] font-medium transition-colors cursor-pointer ${
                  active
                    ? 'text-neutral-100 border-neutral-300'
                    : 'text-neutral-500 border-transparent hover:text-neutral-200'
                }`}
              >
                <Icon className="h-3 w-3 shrink-0" strokeWidth={1.75} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 text-[10px]">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="text-neutral-500">Target users</span>
            <div className="inline-flex rounded-md border border-neutral-800 p-0.5">
              {SCALES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setScaleTarget(s.id)}
                  className={`px-1.5 py-0.5 rounded font-mono text-[10px] transition-colors cursor-pointer ${
                    scaleTarget === s.id
                      ? 'bg-neutral-700 text-white'
                      : 'text-neutral-500 hover:text-neutral-200'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {selectedNode && (
            <button
              type="button"
              onClick={() => onFocusNode?.(selectedNode.id)}
              title="Focus selected component"
              className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-sky-500/10 border border-sky-500/25 text-sky-300 truncate max-w-[160px] cursor-pointer"
            >
              <Crosshair className="h-2.5 w-2.5 shrink-0" />
              <span className="truncate">{selectedNode.data?.label || selectedNode.id}</span>
            </button>
          )}
        </div>
      </div>

      {/* Mode-Aware Quick Prompts */}
      {messages.length <= 2 && (
        <div className="px-3 py-2 border-b border-neutral-800/80 bg-[#121316] flex flex-wrap items-center gap-x-3 gap-y-1 shrink-0 select-none text-[11px]">
          <span className="text-neutral-500">Try</span>
          {getQuickPrompts().map((prompt, idx) => (
            <React.Fragment key={prompt}>
              {idx > 0 && <span className="text-neutral-700" aria-hidden="true">·</span>}
              <button
                type="button"
                onClick={() => askQuestion(prompt)}
                disabled={loading}
                className="text-neutral-400 hover:text-neutral-100 transition-colors cursor-pointer disabled:opacity-50 text-left"
              >
                {prompt}
              </button>
            </React.Fragment>
          ))}
        </div>
      )}

      {/* Chat Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`group/msg relative max-w-[96%] rounded-xl px-3 py-2.5 text-xs leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-white text-neutral-950 font-medium'
                  : idx === 0
                  ? 'text-neutral-400 w-full px-0 py-1'
                  : 'bg-[#191b20] border border-white/[0.08] text-neutral-200 w-full'
              }`}
            >
              {msg.role === 'assistant' && idx > 0 && (
                <div className="flex items-center justify-between gap-2 mb-1.5 pb-1.5 border-b border-white/[0.06] select-none">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    {msg.mode || 'architect'}{msg.scaleTarget ? ` · ${msg.scaleTarget}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(idx, msg.content)}
                    title="Copy response"
                    className="p-1 rounded text-neutral-500 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    {copiedMsgIdx === idx ? (
                      <Check className="h-3 w-3 text-emerald-400" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                  </button>
                </div>
              )}

              {msg.role === 'assistant' ? (
                msg.animate ? (
                  <StreamingFormattedMessage content={msg.content} />
                ) : (
                  <FormattedMessage content={msg.content} />
                )
              ) : (
                <div className="space-y-2">
                  {Array.isArray(msg.images) && msg.images.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {msg.images.map((img) => (
                        <img
                          key={img.id}
                          src={img.previewUrl}
                          alt={img.name}
                          title={img.name}
                          className="h-16 w-16 rounded-lg object-cover border border-neutral-300/60 bg-black/20"
                        />
                      ))}
                    </div>
                  )}
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                </div>
              )}

              {/* Architecture Health Scorecard */}
              <Scorecard score={msg.score} />

              {/* Capacity & Cost Estimate */}
              <CapacityCard estimate={msg.capacityEstimate} scaleTarget={msg.scaleTarget || scaleTarget} />

              {/* Interactive Flaw Cards with Click-to-Focus Node Chips */}
              {Array.isArray(msg.flawsFound) && msg.flawsFound.length > 0 && (
                <div className="mt-2.5 space-y-1.5 border-t border-white/[0.07] pt-2">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1 select-none">
                    <AlertTriangle className="h-3 w-3 text-amber-400" />
                    <span>Findings ({msg.flawsFound.length})</span>
                  </div>
                  {msg.flawsFound.map((flaw, fIdx) => (
                    <div
                      key={fIdx}
                      className={`p-2.5 rounded-lg border text-[11px] space-y-1 ${
                        flaw.severity === 'critical'
                          ? 'bg-rose-500/[0.08] border-rose-500/30 text-rose-100'
                          : flaw.severity === 'warning'
                          ? 'bg-amber-500/[0.08] border-amber-500/30 text-amber-100'
                          : 'bg-black/40 border-neutral-700/80 text-neutral-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold leading-snug">{flaw.title}</span>
                        <span
                          className={`px-1.5 py-0.5 rounded border text-[9px] font-mono uppercase shrink-0 ${
                            CATEGORY_STYLE[flaw.category] || CATEGORY_STYLE.architecture
                          }`}
                        >
                          {flaw.category || flaw.severity}
                        </span>
                      </div>
                      {flaw.reason && <div className="text-[11px] opacity-85 leading-relaxed">{flaw.reason}</div>}
                      {flaw.fix && (
                        <div className="text-[10px] text-emerald-300/95">Fix: {flaw.fix}</div>
                      )}

                      <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1 select-none">
                        <div className="flex flex-wrap gap-1">
                          {Array.isArray(flaw.affectedNodeIds) &&
                            flaw.affectedNodeIds.map((nid) => (
                              <button
                                key={nid}
                                type="button"
                                onClick={() => onFocusNode?.(nid)}
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/50 hover:bg-black/80 border border-white/15 text-[10px] font-mono text-sky-300 cursor-pointer"
                                title="Zoom to component on canvas"
                              >
                                <Crosshair className="h-2.5 w-2.5" />
                                <span>{nodeLabelMap.get(nid) || nid}</span>
                              </button>
                            ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => askQuestion(`Fix only this flaw on my canvas: "${flaw.title}". Recommended fix: ${flaw.fix}`, 'audit')}
                          disabled={loading}
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-white/10 hover:bg-white/20 text-[10px] font-medium text-white transition-colors cursor-pointer disabled:opacity-50"
                        >
                          <Wrench className="h-2.5 w-2.5" />
                          <span>Fix this</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Engineering Trade-offs Accordion */}
              <TradeoffsAccordion tradeoffs={msg.tradeoffs} />

              {/* Diff Preview & Apply Architecture Button */}
              {Array.isArray(msg.nodes) && msg.nodes.length > 0 && (
                <div className="mt-2.5 pt-2.5 border-t border-white/[0.08] space-y-2 select-none">
                  {msg.diff && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-mono">
                      {msg.diff.added > 0 && (
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/25">
                          +{msg.diff.added} added
                        </span>
                      )}
                      {msg.diff.modified > 0 && (
                        <span className="px-1.5 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/25">
                          ~{msg.diff.modified} updated
                        </span>
                      )}
                      {msg.diff.removed > 0 && (
                        <span className="px-1.5 py-0.5 rounded bg-rose-500/15 text-rose-300 border border-rose-500/25">
                          -{msg.diff.removed} removed
                        </span>
                      )}
                      {msg.diff.edgeDelta !== 0 && (
                        <span className="px-1.5 py-0.5 rounded bg-white/[0.06] text-neutral-300 border border-white/10">
                          {msg.diff.edgeDelta > 0 ? `+${msg.diff.edgeDelta}` : msg.diff.edgeDelta} edges
                        </span>
                      )}
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleApplyToCanvas(idx, msg.nodes, msg.edges || [], msg.actionType)}
                      className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        appliedMsgIdx === idx
                          ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                          : 'bg-white hover:bg-neutral-200 text-neutral-950'
                      }`}
                    >
                      {appliedMsgIdx === idx ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Applied to Canvas</span>
                        </>
                      ) : (
                        <>
                          <Wand2 className="h-3.5 w-3.5" />
                          <span>
                            {msg.actionType === 'patch_nodes'
                              ? `Apply Patch (${msg.nodes.length} nodes)`
                              : msg.actionType === 'apply_fix'
                              ? `Apply Fixes (${msg.nodes.length} nodes)`
                              : `Replace Canvas (${msg.nodes.length} nodes)`}
                          </span>
                        </>
                      )}
                    </button>

                    {appliedMsgIdx === idx && canUndoAi && onUndoAiApply && (
                      <button
                        type="button"
                        onClick={() => {
                          onUndoAiApply();
                          setAppliedMsgIdx(null);
                        }}
                        className="px-2.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-xs text-neutral-200 flex items-center gap-1 cursor-pointer"
                      >
                        <Undo2 className="h-3.5 w-3.5" />
                        <span>Undo</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Dynamic Follow-Up Chips */}
            {msg.role === 'assistant' && idx === messages.length - 1 && idx > 0 && !loading && (
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5 select-none">
                {Array.isArray(msg.flawsFound) && msg.flawsFound.length > 0 && (
                  <button
                    type="button"
                    onClick={() => askQuestion('Fix all the critical and warning flaws on my canvas now', 'audit')}
                    className="px-2 py-0.5 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-[10px] font-medium text-emerald-300 border border-emerald-500/30 cursor-pointer"
                  >
                    Fix all flaws
                  </button>
                )}
                {(Array.isArray(msg.followUps) && msg.followUps.length > 0
                  ? msg.followUps
                  : ['Explain simpler with an analogy', 'Estimate cost at 10x traffic']
                ).map((chip) => (
                  <button
                    key={chip}
                    type="button"
                    onClick={() => askQuestion(chip)}
                    className="px-2 py-0.5 rounded bg-neutral-900 hover:bg-neutral-800 text-[10px] text-neutral-300 hover:text-white border border-neutral-800 cursor-pointer text-left"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-neutral-300 bg-[#191b20] border border-white/[0.08] rounded-xl px-3 py-2.5 w-fit select-none">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-sky-400" />
            <span>{(THINKING_STEPS[mode] || THINKING_STEPS.architect)[thinkingIdx]}</span>
          </div>
        )}

        {error && (
          <div className="p-2.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-300 text-[11px] flex items-start gap-2">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Attachment Preview Strip + Auto-Grow Prompt Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          askQuestion(input, undefined, true);
        }}
        className="p-2.5 border-t border-neutral-800 bg-[#101114] flex flex-col gap-2 shrink-0"
      >
        {attachments.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 px-0.5 select-none">
            {attachments.map((img) => (
              <div
                key={img.id}
                className="relative group/att h-14 w-14 rounded-lg overflow-hidden border border-white/15 bg-black/50 shrink-0"
              >
                <img
                  src={img.previewUrl}
                  alt={img.name}
                  title={img.name}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleRemoveAttachment(img.id)}
                  title={`Remove ${img.name}`}
                  aria-label={`Remove ${img.name}`}
                  className="absolute top-0.5 right-0.5 h-4 w-4 rounded-full bg-black/80 hover:bg-rose-600 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="h-2.5 w-2.5" />
                </button>
              </div>
            ))}
            <span className="text-[10px] font-mono text-neutral-500">
              {attachments.length}/{MAX_ATTACHMENTS}
            </span>
          </div>
        )}

        <div className="flex items-end gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png,image/jpeg,image/webp"
            multiple
            className="hidden"
            onChange={(e) => {
              handleAddFiles(e.target.files);
              e.target.value = '';
            }}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={loading || attachments.length >= MAX_ATTACHMENTS}
            title={
              attachments.length >= MAX_ATTACHMENTS
                ? `Max ${MAX_ATTACHMENTS} images attached`
                : 'Attach images (PNG, JPEG, WebP) — or paste / drag & drop'
            }
            aria-label="Attach images"
            className="h-8 w-8 rounded-xl bg-[#191b20] hover:bg-neutral-800 border border-white/10 disabled:opacity-40 text-neutral-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <Paperclip className="h-3.5 w-3.5" />
          </button>
          <textarea
            ref={inputRef}
            rows={1}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder={
              attachments.length > 0
                ? 'Ask about the attached image(s)…'
                : activeModeMeta.placeholder
            }
            disabled={loading}
            className="flex-1 resize-none bg-[#191b20] text-white border border-white/10 rounded-xl px-3 py-2 text-xs placeholder:text-neutral-500 focus:outline-none focus:border-sky-300/60 max-h-28 leading-relaxed"
          />
          <button
            type="submit"
            disabled={loading || (!input.trim() && attachments.length === 0)}
            title="Send (Enter)"
            className="h-8 w-8 rounded-xl bg-white hover:bg-neutral-200 disabled:bg-neutral-800 disabled:text-neutral-500 text-neutral-950 flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </div>
      </form>
    </aside>
  );
}
