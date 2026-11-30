"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, ShareIcon } from "../icons";

export default function CopyButton({ className = "", label = "Copy link" }) {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copyLink}
      className={`ds-btn ds-btn-secondary ${className}`}
    >
      {copied ? (
        <CheckIcon size={14} className="text-success" />
      ) : (
        <ShareIcon size={14} />
      )}
      {copied ? "Link copied" : label}
    </button>
  );
}
