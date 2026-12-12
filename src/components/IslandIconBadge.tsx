import React from "react";
import type { IslandIconType } from "@/data/islands";

interface IslandIconBadgeProps {
  type: IslandIconType;
  size?: "sm" | "md" | "lg";
}

export function IslandIconBadge({ type, size = "md" }: IslandIconBadgeProps) {
  const sizeClasses =
    size === "sm"
      ? "h-8 w-8 rounded-[9px]"
      : size === "lg"
        ? "h-11 w-11 rounded-[12px]"
        : "h-9 w-9 xl:h-10 xl:w-10 rounded-[10px]";

  const isTeal = type === "growth" || type === "sliders" || type === "hub";

  const backgroundStyle = isTeal
    ? "bg-[radial-gradient(circle_at_35%_30%,#12797c_0%,#0a4752_60%,#072c38_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.28),0_3px_10px_rgba(9,53,69,0.28)]"
    : "bg-[radial-gradient(circle_at_35%_30%,#cc8e14_0%,#7b5208_62%,#492f04_100%)] shadow-[inset_0_1px_1px_rgba(255,235,175,0.35),0_3px_10px_rgba(123,82,8,0.28)]";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${sizeClasses} ${backgroundStyle}`}
      aria-hidden="true"
    >
      {/* Subtle glossy inner highlight */}
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/15" />

      {type === "lightbulb" && (
        <svg viewBox="0 0 24 24" className="h-[58%] w-[58%]" fill="none">
          <path
            d="M9.5 18h5M10 20.5h4M12 3.5a5.5 5.5 0 0 0-3.4 9.82c.62.5 1.15 1.25 1.32 2.18h4.16c.17-.93.7-1.68 1.32-2.18A5.5 5.5 0 0 0 12 3.5Z"
            stroke="#FFE07D"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12 7.5v3m-1.5-1.5h3"
            stroke="#FFF4CC"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      )}

      {type === "growth" && (
        <svg viewBox="0 0 24 24" className="h-[60%] w-[60%]" fill="none">
          <rect x="4.5" y="14.5" width="2.7" height="5" rx="0.8" fill="#5EEAD4" />
          <rect x="9" y="11.5" width="2.7" height="8" rx="0.8" fill="#99F6E4" />
          <rect x="13.5" y="8.5" width="2.7" height="11" rx="0.8" fill="#FDE047" />
          <rect x="18" y="5.5" width="2.7" height="14" rx="0.8" fill="#FACC15" />
          <path
            d="M4.5 11.5 10.5 7.2l3.3 2 5.4-4.7m0 0H16m3.2 0v3.1"
            stroke="#FFFFFF"
            strokeWidth="1.65"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {type === "gear" && (
        <svg viewBox="0 0 24 24" className="h-[58%] w-[58%]" fill="none">
          <path
            d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"
            stroke="#FFE07D"
            strokeWidth="1.9"
          />
          <path
            d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"
            stroke="#FFE07D"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {type === "sliders" && (
        <svg viewBox="0 0 24 24" className="h-[58%] w-[58%]" fill="none">
          <path
            d="M4 7h16M4 12h16M4 17h16"
            stroke="#7DD3FC"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="9" cy="7" r="2.1" fill="#FDE047" stroke="#083B3C" strokeWidth="0.9" />
          <circle cx="15.5" cy="12" r="2.1" fill="#5EEAD4" stroke="#083B3C" strokeWidth="0.9" />
          <circle cx="10.5" cy="17" r="2.1" fill="#FDE047" stroke="#083B3C" strokeWidth="0.9" />
        </svg>
      )}

      {type === "wrench" && (
        <svg viewBox="0 0 24 24" className="h-[58%] w-[58%]" fill="none">
          <path
            d="m14.7 6.3 1-1a3.2 3.2 0 0 1 4.4 4.4l-1 1M9.3 17.7l-1 1a3.2 3.2 0 0 1-4.4-4.4l1-1"
            stroke="#FFE07D"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="m16.5 4.5-12 12a1.7 1.7 0 0 0 2.4 2.4l12-12"
            stroke="#FFF3C4"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 5.5 18.5 18.5"
            stroke="#FFE07D"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <circle cx="6.2" cy="6.2" r="2.2" fill="#FFE07D" />
          <circle cx="17.8" cy="17.8" r="2.2" fill="#FFE07D" />
        </svg>
      )}

      {type === "compass" && (
        <svg viewBox="0 0 24 24" className="h-[58%] w-[58%]" fill="none">
          <circle
            cx="12"
            cy="12"
            r="8.2"
            stroke="#FFE07D"
            strokeWidth="1.8"
          />
          <polygon
            points="15.6,8.4 13.4,13.4 8.4,15.6 10.6,10.6"
            fill="#FFF3C4"
            stroke="#FFE07D"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="1.2" fill="#7B5208" />
        </svg>
      )}

      {type === "hub" && (
        <svg viewBox="0 0 24 24" className="h-[58%] w-[58%]" fill="none">
          <circle cx="12" cy="12" r="7.5" stroke="#5EEAD4" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="3" fill="#FDE047" />
        </svg>
      )}
    </span>
  );
}
