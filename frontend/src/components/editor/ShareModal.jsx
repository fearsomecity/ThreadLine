import React, { useState } from 'react';
import { Share2, Copy, Check, Globe, Lock } from 'lucide-react';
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
      <div className="space-y-4 text-xs select-none">
        <p className="text-chatgpt-muted">
          Generate a read-only interactive view of <strong className="text-white">"{projectName}"</strong>.
          Viewers can inspect components, zoom, and test request flow without edit permissions.
        </p>

        {/* Link input with copy button */}
        <div>
          <label className="block text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed mb-1">
            Public Share Link
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={shareUrl}
              className="flex-1 bg-chatgpt-sidebar border border-chatgpt-border rounded-xl px-3 py-2 text-chatgpt-text font-mono text-xs focus:outline-none"
            />
            <Button
              size="sm"
              variant={copied ? 'primary' : 'secondary'}
              icon={copied ? Check : Copy}
              onClick={handleCopy}
            >
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        </div>

        {/* Visibility Setting */}
        <div className="p-3 rounded-xl border border-chatgpt-border bg-chatgpt-sidebar flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {isPublic ? (
              <Globe className="h-4 w-4 text-white" />
            ) : (
              <Lock className="h-4 w-4 text-chatgpt-dimmed" />
            )}
            <div>
              <div className="font-medium text-white">
                {isPublic ? 'Public Read-Only Access' : 'Private (Owner Only)'}
              </div>
              <p className="text-[10px] text-chatgpt-dimmed">
                {isPublic
                  ? 'Anyone with the token can inspect the topology.'
                  : 'Only authenticated owners can view this diagram.'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsPublic(!isPublic)}
            className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors ${
              isPublic ? 'bg-white' : 'bg-chatgpt-hover'
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full shadow-sm transform transition-transform ${
                isPublic ? 'translate-x-5 bg-neutral-900' : 'translate-x-0 bg-chatgpt-muted'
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
