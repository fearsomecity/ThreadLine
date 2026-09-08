import React, { useState } from 'react';
import { Share2, Copy, Check, Globe, Lock, ShieldCheck } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';

export function ShareModal({ isOpen, onClose, projectName }) {
  const [copied, setCopied] = useState(false);
  const [isPublic, setIsPublic] = useState(true);

  const shareUrl = `${window.location.origin}/share/tok_${Math.random().toString(36).substring(2, 10)}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Share Architecture Diagram"
      maxWidth="max-w-md"
    >
      <div className="space-y-4 text-xs">
        <p className="text-slate-300">
          Generate a read-only interactive view of <strong className="text-white">"{projectName}"</strong>.
          Viewers can inspect components, zoom, and test request flow without edit permissions.
        </p>

        {/* Link input with copy button */}
        <div>
          <label className="block text-[11px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
            Public Share Link
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 bg-dark-950 border border-dark-700 rounded-md px-3 py-2 text-slate-300 font-mono text-xs focus:outline-none"
            />
            <Button
              size="sm"
              variant={copied ? 'accent' : 'secondary'}
              icon={copied ? Check : Copy}
              onClick={handleCopy}
            >
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        </div>

        {/* Visibility Setting */}
        <div className="p-3 rounded-lg border border-dark-800 bg-dark-950/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {isPublic ? (
              <Globe className="h-4 w-4 text-accent-cyan" />
            ) : (
              <Lock className="h-4 w-4 text-slate-500" />
            )}
            <div>
              <div className="font-semibold text-slate-200">
                {isPublic ? 'Public Read-Only Access' : 'Private (Owner Only)'}
              </div>
              <p className="text-[11px] text-slate-400">
                {isPublic
                  ? 'Anyone with the token can inspect the topology.'
                  : 'Only authenticated owners can view this diagram.'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsPublic(!isPublic)}
            className={`w-11 h-6 flex items-center rounded-full p-1 transition-colors ${
              isPublic ? 'bg-brand-600' : 'bg-dark-800'
            }`}
          >
            <div
              className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                isPublic ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <div className="pt-2 flex justify-end">
          <Button variant="secondary" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </Modal>
  );
}
