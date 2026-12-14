import React, { useState, useEffect, useMemo } from 'react';
import { Copy, Check, Globe, Lock, ExternalLink } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { projectsApi } from '../../services/projectsApi';
import { encodeSharePayload } from '../../utils/shareCodec';

export function ShareModal({
  isOpen,
  onClose,
  project,
  projectName,
  nodes = [],
  edges = [],
  onProjectShared,
}) {
  const [copied, setCopied] = useState(false);
  const [isPublic, setIsPublic] = useState(Boolean(project?.isPublic));
  const [serverToken, setServerToken] = useState(project?.shareToken || '');

  // Local-only projects retain a deliberate, browser-generated fallback link.
  const instantToken = useMemo(() => {
    if (!isOpen) return '';
    try {
      return encodeSharePayload({
        name: projectName || 'Shared Architecture',
        nodes,
        edges,
      });
    } catch {
      return '';
    }
  }, [isOpen, projectName, nodes, edges]);

  useEffect(() => {
    if (!isOpen) return;
    setServerToken(project?.shareToken || '');
    setIsPublic(Boolean(project?.isPublic));

    // Only refresh an already-public link; opening the dialog never publishes a project.
    const targetId = project?.id || project?._id;
    if (!project?.isPublic || !targetId || String(targetId).startsWith('local_') || project?.shareToken) return;

    projectsApi
      .share(targetId, true, false)
      .then((res) => {
        if (res?.shareToken) {
          setServerToken(res.shareToken);
          setIsPublic(Boolean(res.isPublic));
          onProjectShared?.(res.project);
        }
      })
      .catch(() => {
        // Fallback to instantToken automatically — no error shown
      });
  }, [isOpen, project?.id, project?._id, project?.shareToken, project?.isPublic]);

  const activeToken = serverToken || instantToken;
  const shareUrl = isPublic && activeToken ? `${window.location.origin}/share/${activeToken}` : '';

  const handleCopy = () => {
    if (!shareUrl) return;
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleToggleVisibility = async () => {
    const nextPublic = !isPublic;
    const targetId = project?.id || project?._id;
    if (targetId && !String(targetId).startsWith('local_')) {
      try {
        const res = await projectsApi.share(targetId, nextPublic, false);
        setServerToken(res.shareToken || '');
        setIsPublic(Boolean(res.isPublic));
        onProjectShared?.(res.project);
      } catch {
        // Keep the previous, safer visibility state if the persistence request fails.
      }
      return;
    }
    setIsPublic(nextPublic);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Share Architecture Diagram"
      maxWidth="max-w-md"
    >
      <div className="space-y-4 text-xs select-none">
        {/* Link input with copy button */}
        <div>
          <label htmlFor="share-link" className="block text-[10px] font-mono uppercase tracking-wider text-chatgpt-dimmed mb-1">
            Public Share Link
          </label>
          <div className="flex items-center gap-2">
            <input
              id="share-link"
              type="text"
              readOnly
              value={isPublic ? shareUrl : 'Link disabled (Private)'}
              className="flex-1 bg-chatgpt-sidebar border border-chatgpt-border rounded-xl px-3 py-2 text-chatgpt-text font-mono text-xs focus:outline-none"
            />
            <Button
              size="sm"
              variant={copied ? 'primary' : 'secondary'}
              icon={copied ? Check : Copy}
              onClick={handleCopy}
              disabled={!shareUrl}
            >
              {copied ? 'Copied' : 'Copy'}
            </Button>
          </div>
        </div>

        {/* Visibility Setting */}
        <div className="p-3 rounded-xl border border-chatgpt-border bg-chatgpt-sidebar flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {isPublic ? (
              <Globe className="h-4 w-4 text-emerald-400" />
            ) : (
              <Lock className="h-4 w-4 text-chatgpt-dimmed" />
            )}
            <div>
              <div className="font-medium text-white">
                {isPublic ? 'Public Read-Only Access' : 'Private (Owner Only)'}
              </div>
              <p className="text-[10px] text-chatgpt-dimmed">
                {isPublic
                  ? 'Anyone with this link can inspect the topology.'
                  : 'Only you can view this diagram.'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleToggleVisibility}
            role="switch"
            aria-checked={isPublic}
            aria-label="Enable public read-only access"
            className={`w-10 h-5 flex items-center rounded-full p-0.5 transition-colors cursor-pointer ${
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

        <div className="pt-2 flex items-center justify-between">
          {shareUrl ? (
            <a
              href={shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-neutral-300 hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Open shared view</span>
            </a>
          ) : (
            <span />
          )}
          <Button variant="secondary" onClick={onClose}>
            Done
          </Button>
        </div>
      </div>
    </Modal>
  );
}
