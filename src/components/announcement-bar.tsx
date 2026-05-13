"use client";

import { useEffect, useState } from "react";
import { CloseIcon } from "./icons";

const STORAGE_KEY = "fh-announcement-dismissed";

export function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    setDismissed(localStorage.getItem(STORAGE_KEY) === "1");
  }, []);

  if (dismissed) return null;

  function handleDismiss() {
    localStorage.setItem(STORAGE_KEY, "1");
    setDismissed(true);
  }

  return (
    <div className="bg-charcoal text-white relative" style={{ height: "36px", lineHeight: "36px" }}>
      <p className="text-[11px] font-medium tracking-wide text-center">
        Free Shipping on Orders over 299 zl - Easy Returns.
      </p>
      <button
        onClick={handleDismiss}
        aria-label="Dismiss announcement"
        className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:opacity-70 transition-opacity flex items-center"
      >
        <CloseIcon className="h-3 w-3" />
      </button>
    </div>
  );
}
