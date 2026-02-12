"use client";

import { useState } from "react";

interface Mention {
  id: string;
  url: string;
  title: string | null;
  snippet: string | null;
  source: string | null;
  status: string;
  createdAt: Date;
}

const STATUS_COLORS: Record<string, string> = {
  ACTIVE: "bg-red-100 text-red-700",
  REMOVAL_REQUESTED: "bg-yellow-100 text-yellow-700",
  REMOVED: "bg-green-100 text-green-700",
  FAILED: "bg-gray-100 text-gray-700",
};

export function MentionList({ mentions }: { mentions: Mention[] }) {
  const [requestingId, setRequestingId] = useState<string | null>(null);

  async function requestRemoval(mentionId: string) {
    setRequestingId(mentionId);
    await fetch("/api/removals", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mentionId, type: "GDPR_REQUEST" }),
    });
    setRequestingId(null);
    window.location.reload();
  }

  if (mentions.length === 0) {
    return (
      <div className="mt-4 rounded-xl border border-dashed border-gray-300 bg-white p-12 text-center text-gray-500">
        No mentions found yet. Run a scan to discover mentions of you online.
      </div>
    );
  }

  return (
    <div className="mt-4 space-y-3">
      {mentions.map((mention) => (
        <div
          key={mention.id}
          className="flex items-start justify-between rounded-xl border border-gray-200 bg-white p-4"
        >
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  STATUS_COLORS[mention.status] || "bg-gray-100 text-gray-700"
                }`}
              >
                {mention.status.replace("_", " ")}
              </span>
              {mention.source && (
                <span className="text-xs text-gray-400">{mention.source}</span>
              )}
            </div>
            <h4 className="mt-1 truncate font-medium">
              {mention.title || mention.url}
            </h4>
            {mention.snippet && (
              <p className="mt-1 line-clamp-2 text-sm text-gray-500">
                {mention.snippet}
              </p>
            )}
            <a
              href={mention.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 block truncate text-xs text-brand-600 hover:underline"
            >
              {mention.url}
            </a>
          </div>
          <div className="ml-4 flex-shrink-0">
            {mention.status === "ACTIVE" && (
              <button
                onClick={() => requestRemoval(mention.id)}
                disabled={requestingId === mention.id}
                className="rounded-lg bg-red-50 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-100 disabled:opacity-50"
              >
                {requestingId === mention.id ? "Requesting..." : "Request Removal"}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
