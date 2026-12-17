import type { IslandZone } from "./islands";
import type { SubIslandConfig, SubIslandOption } from "./subIslands";

export const PRIORITY_STORAGE_PREFIX = "sd-outcomes:";

export function parseOutcomeIds(
  rawQuery: string | null | undefined,
  subIsland: SubIslandConfig
): string[] {
  const validIds = new Set(subIsland.options.map((o) => o.id));
  if (rawQuery) {
    const parsed = rawQuery
      .split(",")
      .map((s) => s.trim())
      .filter((id) => validIds.has(id));
    if (parsed.length > 0) return Array.from(new Set(parsed));
  }
  return [];
}

export function resolveSelectedOptions(
  subIsland: SubIslandConfig,
  outcomeIds: string[]
): SubIslandOption[] {
  if (outcomeIds.length === 0) {
    return subIsland.options.slice(0, 3);
  }
  const byId = new Map(subIsland.options.map((o) => [o.id, o]));
  const matched = outcomeIds
    .map((id) => byId.get(id))
    .filter((o): o is SubIslandOption => Boolean(o));
  return matched.length > 0 ? matched : subIsland.options.slice(0, 3);
}

export function saveStoredOutcomes(slug: string, ids: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(
      `${PRIORITY_STORAGE_PREFIX}${slug}`,
      JSON.stringify(ids)
    );
  } catch {
    // Ignore storage quota / private-mode restrictions
  }
}

export function readStoredOutcomes(
  slug: string,
  subIsland: SubIslandConfig
): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.sessionStorage.getItem(
      `${PRIORITY_STORAGE_PREFIX}${slug}`
    );
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = new Set(subIsland.options.map((o) => o.id));
    return parsed.filter(
      (id): id is string => typeof id === "string" && valid.has(id)
    );
  } catch {
    return [];
  }
}

const ENTRY_GOAL_PHRASES: Record<string, string> = {
  "i-have-an-idea": "turn your idea into a validated digital solution",
  "grow-my-business": "grow your business",
  "too-much-time-wasted": "make your operations faster and more efficient",
  "better-control-of-business":
    "gain real-time visibility and stronger control of your business",
  "something-isnt-working": "pinpoint and resolve what's holding your business back",
  "help-figuring-things-out": "find the right technology direction for your business",
};

function lowerFirst(str: string): string {
  if (!str) return str;
  if (str.startsWith("AI ") || str.startsWith("KPI")) return str;
  return str.charAt(0).toLowerCase() + str.slice(1);
}

export function buildPriorityHeadlineSummary(
  island: IslandZone,
  selectedOptions: SubIslandOption[]
): string {
  const baseGoal =
    ENTRY_GOAL_PHRASES[island.slug] ?? lowerFirst(island.fullTitle);
  const labels = selectedOptions.slice(0, 3).map((o) => lowerFirst(o.fullLabel));

  if (labels.length === 0) {
    return `You're looking to ${baseGoal}. Let's explore how technology can help you achieve these goals.`;
  }
  if (labels.length === 1) {
    return `You're looking to ${baseGoal} and ${labels[0]}. Let's explore how technology can help you achieve these goals.`;
  }
  const last = labels[labels.length - 1];
  const head = labels.slice(0, -1).join(", ");
  return `You're looking to ${baseGoal}, ${head} and ${last}. Let's explore how technology can help you achieve these goals.`;
}
