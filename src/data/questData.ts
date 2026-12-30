import type { PixelIconName } from '@/components/atoms/PixelIcon/PixelIcon';

export interface QuestNode {
  id: string;
  label: string;
  hint: string;
  xp: number;
  icon: PixelIconName;
}

export const QUEST_NODES: QuestNode[] = [
  { id: 'computer', label: 'NARAIN.OS PC', hint: 'Boot the workstation OS', xp: 200, icon: 'pc' },
  { id: 'videoGame', label: 'N-Station 2', hint: 'Open the 10-project Memory Vault', xp: 200, icon: 'gamepad' },
  { id: 'trophy', label: 'Trophy Pedestal', hint: 'Inspect national awards & gallery', xp: 200, icon: 'trophy' },
  { id: 'logbook', label: 'Dev Log Shelf', hint: 'Read the 10 engineering build logs', xp: 150, icon: 'book' },
  { id: 'backpack', label: 'Field Backpack', hint: 'Open Narain’s folded CV & PDF', xp: 150, icon: 'backpack' },
  { id: 'picture', label: 'Space Torus', hint: 'NASA Beyond Earth blueprint', xp: 100, icon: 'orbit' },
  { id: 'picture2', label: 'Dual-Degree Wall', hint: 'IIT Madras × NIAT foundations', xp: 100, icon: 'grad' },
  { id: 'kbot', label: 'K-Bot Rover', hint: 'Ping the edge Jetson rover', xp: 100, icon: 'bot' },
  { id: 'coffee', label: 'Filter Coffee', hint: 'Grab 2 AM Chennai fuel', xp: 50, icon: 'coffee' },
];

export const TOTAL_QUEST_XP = QUEST_NODES.reduce((sum, n) => sum + n.xp, 0);

export function getRankForXP(xp: number): { level: number; title: string } {
  if (xp >= TOTAL_QUEST_XP) return { level: 5, title: 'SYNCED ARCHITECT' };
  if (xp >= 800) return { level: 4, title: 'SYSTEMS LEAD' };
  if (xp >= 500) return { level: 3, title: 'EDGE BUILDER' };
  if (xp >= 200) return { level: 2, title: 'LAB EXPLORER' };
  return { level: 1, title: 'VISITOR' };
}

export const KBOT_QUIPS = [
  'K-Bot: BEEP! Project K hit <120ms edge inference on Jetson Orin — and took ₹3,00,000 Runner-Up in New Delhi!',
  'K-Bot: Did you know? Project-MELV sends ~200B JSON events instead of raw video — 99.82% bandwidth saved!',
  'K-Bot: Checking Polars LazyFrame... 1,000,000 rows profiled in 0.42s. Zero leakage detected.',
  'K-Bot: Quorum’s Contrarian agent surfaced 3.2× more blind spots than a polite single-prompt LLM!',
  'K-Bot: Safety check: MECH-G requires OSHA 1910.147 LOTO digital sign-off before any 35 Nm bolt spec.',
];

export const COFFEE_QUIPS = [
  'Fresh South Indian filter coffee! (+50 XP) — "Usually somewhere between sketching an architecture at midnight and shipping it cleanly."',
  'Steam rising! Remember: AxoWeb grew from cold outreach (200+ businesses) to 20+ active clients & ₹10L+ over late-night brews like this.',
];
