"use client";

import { useState } from "react";

const FEED_URL = "https://pack786.com/calendar.ics";

export default function CopyFeedUrl() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(FEED_URL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable — the URL is still shown as selectable text below.
    }
  }

  return (
    <div className="mt-3 flex flex-wrap items-center gap-2">
      <code className="rounded-lg bg-white px-3 py-2 text-sm text-trail-ink/80 border border-trail-line select-all">
        {FEED_URL}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        className="rounded-full border border-trail-blue px-4 py-2 text-sm font-semibold text-trail-blue hover:bg-trail-blue hover:text-white"
      >
        {copied ? "Copied!" : "Copy"}
      </button>
    </div>
  );
}
