import React from "react";
import {
  BarChart3,
  Binoculars,
  Bot,
  Boxes,
  CheckCircle2,
  ClipboardCheck,
  Coins,
  Cpu,
  Crosshair,
  Database,
  FileStack,
  Filter,
  Globe,
  Headphones,
  Layers,
  Lightbulb,
  Link2,
  MonitorCheck,
  Package,
  Rocket,
  Route,
  Search,
  Settings,
  Star,
  Target,
  TrendingUp,
  TriangleAlert,
  UserCheck,
  Users,
} from "lucide-react";
import type { BadgeTone, SubIconType } from "@/data/subIslands";

interface SubIslandIconBadgeProps {
  icon: SubIconType;
  tone: BadgeTone;
  size?: "sm" | "md" | "lg";
}

const TONE_CLASSES: Record<BadgeTone, string> = {
  amber:
    "bg-[linear-gradient(145deg,#fbbf24_0%,#d97706_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_12px_rgba(217,119,6,0.34)]",
  indigo:
    "bg-[linear-gradient(145deg,#818cf8_0%,#4f46e5_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_12px_rgba(79,70,229,0.34)]",
  purple:
    "bg-[linear-gradient(145deg,#a78bfa_0%,#6d28d9_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_12px_rgba(109,40,217,0.34)]",
  violet:
    "bg-[linear-gradient(145deg,#9333ea_0%,#5b21b6_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.38),0_4px_12px_rgba(91,33,182,0.34)]",
  teal:
    "bg-[linear-gradient(145deg,#14b8a6_0%,#0f766e_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_4px_12px_rgba(15,118,110,0.34)]",
  orange:
    "bg-[linear-gradient(145deg,#fb923c_0%,#ea580c_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_4px_12px_rgba(234,88,12,0.34)]",
  blue:
    "bg-[linear-gradient(145deg,#3b82f6_0%,#1d4ed8_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_4px_12px_rgba(29,78,216,0.34)]",
  cyan:
    "bg-[linear-gradient(145deg,#2dd4bf_0%,#0d9488_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.42),0_4px_12px_rgba(13,148,136,0.32)]",
  green:
    "bg-[linear-gradient(145deg,#4ade80_0%,#16a34a_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),0_4px_12px_rgba(22,163,74,0.32)]",
  red:
    "bg-[linear-gradient(145deg,#f87171_0%,#dc2626_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_12px_rgba(220,38,38,0.34)]",
  pink:
    "bg-[linear-gradient(145deg,#ec4899_0%,#be185d_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_12px_rgba(190,24,93,0.34)]",
  rose:
    "bg-[linear-gradient(145deg,#f43f5e_0%,#be123c_100%)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.4),0_4px_12px_rgba(190,18,60,0.34)]",
};

function renderIcon(icon: SubIconType, className: string) {
  const props = { className, strokeWidth: 2.1 };
  switch (icon) {
    case "clipboard-check":
      return <ClipboardCheck {...props} />;
    case "cubes":
      return <Boxes {...props} />;
    case "ai-chip":
      return <Cpu {...props} />;
    case "layers":
      return <Layers {...props} />;
    case "rocket":
      return <Rocket {...props} />;
    case "trend-up":
      return <TrendingUp {...props} />;
    case "binoculars":
      return <Binoculars {...props} />;
    case "target":
      return <Target {...props} />;
    case "users-group":
      return <Users {...props} />;
    case "gear":
      return <Settings {...props} />;
    case "knight":
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M8 19h8M7 21h10M9.5 19l.5-4.5-2.2-1.5c-.7-.5-.8-1.5-.2-2.2L10 8l1-3 2.5 1c1.8.8 3 2.6 3 4.6V19" />
          <circle cx="11.8" cy="9.2" r="0.7" fill="currentColor" stroke="none" />
        </svg>
      );
    case "coins":
      return <Coins {...props} />;
    case "team":
      return <UserCheck {...props} />;
    case "inventory":
      return <Package {...props} />;
    case "warning":
      return <TriangleAlert {...props} />;
    case "docs":
      return <FileStack {...props} />;
    case "speed-check":
      return <CheckCircle2 {...props} />;
    case "robot":
      return <Bot {...props} />;
    case "link":
      return <Link2 {...props} />;
    case "database":
      return <Database {...props} />;
    case "crosshair":
      return <Crosshair {...props} />;
    case "productivity":
      return <BarChart3 {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "funnel":
      return <Filter {...props} />;
    case "lightbulb":
      return <Lightbulb {...props} />;
    case "headset":
      return <Headphones {...props} />;
    case "route":
      return <Route {...props} />;
    case "monitor-check":
      return <MonitorCheck {...props} />;
    case "search":
      return <Search {...props} />;
    case "users-star":
      return (
        <span className={`relative inline-flex items-center justify-center ${className}`}>
          <Users className="h-full w-full" strokeWidth={2.0} />
          <Star className="absolute -right-[22%] -top-[14%] h-[44%] w-[44%] fill-current" strokeWidth={1.6} />
        </span>
      );
    case "bar-x":
      return <BarChart3 {...props} />;
  }
}

export function SubIslandIconBadge({
  icon,
  tone,
  size = "md",
}: SubIslandIconBadgeProps) {
  const sizeClass =
    size === "sm"
      ? "h-7 w-7 rounded-[8px]"
      : size === "lg"
        ? "h-11 w-11 rounded-[12px]"
        : "h-[78%] aspect-square rounded-[clamp(7px,0.75cqw,12px)]";

  const iconSize =
    size === "sm"
      ? "h-3.5 w-3.5"
      : size === "lg"
        ? "h-5 w-5"
        : "h-[56%] w-[56%]";

  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden text-white ${sizeClass} ${TONE_CLASSES[tone]}`}
      aria-hidden="true"
    >
      <span className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.32),transparent_60%)]" />
      {renderIcon(icon, `relative ${iconSize}`)}
    </span>
  );
}
