import React, { useState, useRef, useEffect } from 'react';
import {
  GraduationCap,
  Send,
  X,
  Trash2,
  Loader2,
  Sparkles,
  HelpCircle,
  Wand2,
  Check,
  AlertTriangle,
} from 'lucide-react';
import { aiApi } from '../../services/aiApi';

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
}) {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        'Hi! I am your Threadline AI Teacher & Architect. I can explain concepts, find bugs/flaws in your design, or build a complete system on your canvas from your requirements.',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [appliedMsgIdx, setAppliedMsgIdx] = useState(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const askQuestion = async (text) => {
    const trimmed = (text || '').trim();
    if (!trimmed || loading) return;

    const userMsg = { role: 'user', content: trimmed };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setError('');
    setLoading(true);

    try {
      const result = await aiApi.teach({
        question: trimmed,
        projectName,
        nodes,
        edges,
        findings,
        selectedNode,
        history: messages.slice(1),
      });
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: result.reply,
          actionType: result.actionType,
          nodes: result.nodes,
          edges: result.edges,
          flawsFound: result.flawsFound,
        },
      ]);
    } catch (err) {
      setError(err.message || 'Could not reach AI Teacher.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen && pendingPrompt) {
      askQuestion(pendingPrompt);
      onClearPendingPrompt?.();
    }
  }, [isOpen, pendingPrompt]);

  if (!isOpen) return null;

  const quickPrompts = [
    ...(nodes.length === 0
      ? ['Design a scalable e-commerce system & draw it']
      : ['Find bugs and design flaws in my architecture']),
    ...(nodes.length > 0 ? ['Explain my current diagram simply'] : []),
    ...(selectedNode
      ? [`What does "${selectedNode.data?.label || 'this component'}" do?`]
      : []),
    'Design a real-time chat app like WhatsApp',
  ];

  const handleClear = () => {
    setMessages([
      {
        role: 'assistant',
        content:
          'Chat cleared! Ask me to explain a concept, review your diagram for bugs, or design a new system.',
      },
    ]);
    setAppliedMsgIdx(null);
    setError('');
  };

  const handleApplyToCanvas = (idx, newNodes, newEdges) => {
    onApplyArchitecture?.(newNodes, newEdges);
    setAppliedMsgIdx(idx);
  };

  return (
    <aside className="absolute inset-y-0 right-0 h-full w-full sm:relative sm:w-96 border-l border-neutral-800 bg-[#141414] flex flex-col z-30 shrink-0 select-text shadow-2xl sm:shadow-none">
      {/* Header */}
      <div className="h-10 border-b border-neutral-800 px-3.5 flex items-center justify-between shrink-0 select-none">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-md bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
            <GraduationCap className="h-3.5 w-3.5 text-emerald-400" />
          </div>
          <span className="text-xs font-semibold text-white">AI Teacher</span>
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
            Architect
          </span>
        </div>

        <div className="flex items-center gap-1">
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
            title="Close AI Teacher"
            className="h-6 w-6 rounded text-neutral-400 hover:text-white hover:bg-neutral-800 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="p-2.5 border-b border-neutral-800 bg-[#121212] flex flex-wrap gap-1.5 shrink-0 select-none">
        {quickPrompts.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => askQuestion(prompt)}
            disabled={loading}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-neutral-800/80 hover:bg-neutral-700 border border-neutral-700/80 text-[11px] text-neutral-200 transition-colors cursor-pointer disabled:opacity-50 text-left"
          >
            <Sparkles className="h-2.5 w-2.5 text-emerald-400 shrink-0" />
            <span className="truncate max-w-[270px]">{prompt}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-3">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex flex-col ${
              msg.role === 'user' ? 'items-end' : 'items-start'
            }`}
          >
            <div
              className={`max-w-[94%] rounded-xl px-3 py-2 text-xs leading-relaxed whitespace-pre-wrap ${
                msg.role === 'user'
                  ? 'bg-white text-neutral-950 font-medium'
                  : 'bg-[#1b1b1e] border border-neutral-800 text-neutral-200'
              }`}
            >
              {msg.content}

              {/* Deeper Flaws Found Cards */}
              {Array.isArray(msg.flawsFound) && msg.flawsFound.length > 0 && (
                <div className="mt-2.5 space-y-1.5 border-t border-neutral-800 pt-2">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 flex items-center gap-1">
                    <AlertTriangle className="h-3 w-3 text-amber-400" />
                    <span>Design Flaws Found ({msg.flawsFound.length})</span>
                  </div>
                  {msg.flawsFound.map((flaw, fIdx) => (
                    <div
                      key={fIdx}
                      className={`p-2 rounded-lg border text-[11px] ${
                        flaw.severity === 'critical'
                          ? 'bg-red-500/10 border-red-500/30 text-red-200'
                          : flaw.severity === 'warning'
                          ? 'bg-amber-500/10 border-amber-500/30 text-amber-200'
                          : 'bg-neutral-900 border-neutral-700 text-neutral-300'
                      }`}
                    >
                      <div className="font-semibold">{flaw.title}</div>
                      {flaw.reason && <div className="opacity-90 mt-0.5">{flaw.reason}</div>}
                      {flaw.fix && (
                        <div className="mt-1 text-[10px] text-emerald-300">
                          Fix: {flaw.fix}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}

              {/* Apply Generated / Fixed Architecture Button */}
              {Array.isArray(msg.nodes) && msg.nodes.length > 0 && (
                <div className="mt-2.5 pt-2 border-t border-neutral-800 flex items-center justify-between gap-2 select-none">
                  <button
                    type="button"
                    onClick={() => handleApplyToCanvas(idx, msg.nodes, msg.edges || [])}
                    className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      appliedMsgIdx === idx
                        ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                        : 'bg-emerald-500 hover:bg-emerald-400 text-neutral-950'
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
                        <span>Apply to Canvas ({msg.nodes.length} nodes)</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>

            {msg.role === 'assistant' && idx === messages.length - 1 && idx > 0 && !loading && (
              <div className="flex flex-wrap items-center gap-1.5 mt-1.5 select-none">
                {Array.isArray(msg.flawsFound) && msg.flawsFound.length > 0 && (
                  <button
                    type="button"
                    onClick={() => askQuestion('Fix all these flaws on my canvas now')}
                    className="px-2 py-0.5 rounded bg-emerald-500/15 hover:bg-emerald-500/25 text-[10px] text-emerald-300 border border-emerald-500/30 cursor-pointer"
                  >
                    Fix these flaws
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => askQuestion('Explain that even simpler with an everyday analogy')}
                  className="px-2 py-0.5 rounded bg-neutral-800/70 hover:bg-neutral-700 text-[10px] text-neutral-300 border border-neutral-700/60 cursor-pointer"
                >
                  Explain simpler
                </button>
                <button
                  type="button"
                  onClick={() => askQuestion('Give me a real-world example of this')}
                  className="px-2 py-0.5 rounded bg-neutral-800/70 hover:bg-neutral-700 text-[10px] text-neutral-300 border border-neutral-700/60 cursor-pointer"
                >
                  Give example
                </button>
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-neutral-400 bg-[#1b1b1e] border border-neutral-800 rounded-xl px-3 py-2.5 w-fit">
            <Loader2 className="h-3.5 w-3.5 animate-spin text-emerald-400" />
            <span>Designing & thinking...</span>
          </div>
        )}

        {error && (
          <div className="p-2.5 rounded-lg border border-red-500/30 bg-red-500/10 text-red-300 text-[11px] flex items-start gap-2">
            <HelpCircle className="h-3.5 w-3.5 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          askQuestion(input);
        }}
        className="p-2.5 border-t border-neutral-800 bg-[#121212] flex items-center gap-2 shrink-0"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask a doubt, review flaws, or design a system..."
          disabled={loading}
          className="flex-1 bg-[#1c1c1c] text-white border border-neutral-800 rounded-lg px-3 py-2 text-xs placeholder:text-neutral-500 focus:outline-none focus:border-emerald-500/50"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          title="Send to AI Teacher"
          className="h-8 w-8 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:bg-neutral-800 disabled:text-neutral-500 text-neutral-950 flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <Send className="h-3.5 w-3.5" />
        </button>
      </form>
    </aside>
  );
}
