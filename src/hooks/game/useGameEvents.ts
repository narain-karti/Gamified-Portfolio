import { useState, useRef, useEffect, useCallback } from 'react';
import { useSound } from '@/context/SoundContext';
import { type Player } from '@interfaces/types';
import { WORLD_ENTITIES } from '@/interfaces/constants';
import { KBOT_QUIPS, COFFEE_QUIPS } from '@/data/questData';
import { type TranslationKeys } from '@/utils/translationsKeys';

export type ActivePromptType =
  | 'computer'
  | 'videoGame'
  | 'trophy'
  | 'logbook'
  | 'backpack'
  | 'picture'
  | 'picture2'
  | 'kbot'
  | 'coffee'
  | null;

const QUEST_STORAGE_KEY = 'narain_os_discovered_nodes';

export const useGameEvents = (
  gameStatus: string,
  player: Player,
  announce: (msg: string) => void,
  t: (key: TranslationKeys) => string
) => {
  const [gameEventMessage, setGameEventMessage] = useState<string | null>(null);
  const [activePrompt, setActivePrompt] = useState<ActivePromptType>(null);
  const [kbotIdx, setKbotIdx] = useState(0);
  const [coffeeIdx, setCoffeeIdx] = useState(0);
  const [discoveredIds, setDiscoveredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(QUEST_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [xpToast, setXpToast] = useState<string | null>(null);

  const computerEventTriggeredRef = useRef(false);
  const { playSfx } = useSound();

  const markDiscovered = useCallback(
    (nodeId: string, label: string, xp: number) => {
      setDiscoveredIds((prev) => {
        if (prev.includes(nodeId)) return prev;
        const next = [...prev, nodeId];
        try {
          localStorage.setItem(QUEST_STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage errors
        }
        setXpToast(`+${xp} XP · ${label}`);
        setTimeout(() => setXpToast(null), 2400);
        playSfx('memory_save_success');
        return next;
      });
    },
    [playSfx]
  );

  const resetQuests = useCallback(() => {
    setDiscoveredIds([]);
    try {
      localStorage.removeItem(QUEST_STORAGE_KEY);
    } catch {
      // ignore
    }
    setXpToast('Quest log reset');
    setTimeout(() => setXpToast(null), 1800);
  }, []);

  const triggerObjectEvent = useCallback(
    (objId: string) => {
      let msg = '';
      if (objId === 'computer') {
        msg = t('game_event_computer_found');
        setActivePrompt('computer');
        markDiscovered('computer', 'NARAIN.OS PC', 200);
      } else if (objId === 'videoGame') {
        msg = t('game_event_videogame_found');
        setActivePrompt('videoGame');
        markDiscovered('videoGame', 'N-Station 2', 200);
      } else if (objId === 'trophy') {
        msg =
          'National Trophy Pedestal — Marinotex 2026 Winner, OpenAI Academy × NxtWave ₹3L First Runner-Up (70,000+ students), BRAVE 2026 Best Innovation & People’s Choice, TakeOver’26 Top Rank & NASA Space Settlement Zonal Award!';
        setActivePrompt('trophy');
        markDiscovered('trophy', 'Hall of Fame', 200);
      } else if (objId === 'logbook') {
        msg =
          'Engineering Log Shelf — 10 commit-history build journals covering DATADOC, MECH-G, Project-MELV, Project K, DECEPTRIX, Quorum, Walkthrough v2, AxoWeb & real national finale field notes!';
        setActivePrompt('logbook');
        markDiscovered('logbook', 'Dev Log Shelf', 150);
      } else if (objId === 'backpack') {
        msg = t('game_event_backpack_found');
        setActivePrompt('backpack');
        markDiscovered('backpack', 'Field Backpack', 150);
      } else if (objId === 'picture') {
        msg =
          'BEYOND EARTH (NASA Zonal Award) — Independently designed a 1.0g rotating torus space habitat (224m radius, 2.0 RPM), lunar/asteroid ISRU, 5m regolith shielding, and 99.7% closed-loop CELSS water recycling.';
        setActivePrompt('picture');
        markDiscovered('picture', 'Space Torus Poster', 100);
      } else if (objId === 'picture2') {
        msg =
          'Dual-Degree Wall — B.S. in Data Science & Applications at IIT Madras alongside B.Tech in CSE (AI/ML · CGPA 9.2) at NIAT. Also: NSO & IMO Zonal-level selections & JEE Main 2025 qualified!';
        setActivePrompt('picture2');
        markDiscovered('picture2', 'Dual-Degree Wall', 100);
      } else if (objId === 'kbot') {
        msg = KBOT_QUIPS[kbotIdx % KBOT_QUIPS.length];
        setKbotIdx((i) => i + 1);
        setActivePrompt('kbot');
        playSfx('game_cat');
        markDiscovered('kbot', 'K-Bot Rover', 100);
      } else if (objId === 'coffee') {
        msg = COFFEE_QUIPS[coffeeIdx % COFFEE_QUIPS.length];
        setCoffeeIdx((i) => i + 1);
        setActivePrompt('coffee');
        playSfx('click');
        markDiscovered('coffee', 'Filter Coffee', 50);
      } else {
        return;
      }

      setGameEventMessage(msg);
      announce(msg);
    },
    [t, announce, playSfx, kbotIdx, coffeeIdx, markDiscovered]
  );

  // Subtle proximity trigger for Workstation PC (matches original room flow!)
  useEffect(() => {
    if (gameStatus !== 'playing') return;
    const computerObj = WORLD_ENTITIES.find((obj) => obj.id === 'computer');
    if (!computerObj) return;

    const hit =
      player.position.x < computerObj.position.x + computerObj.size.x &&
      player.position.x + player.size.x > computerObj.position.x &&
      player.position.y < computerObj.position.y + computerObj.size.y &&
      player.position.y + player.size.y > computerObj.position.y;

    if (hit && !computerEventTriggeredRef.current) {
      computerEventTriggeredRef.current = true;
      setTimeout(() => {
        triggerObjectEvent('computer');
      }, 0);
    } else if (!hit) {
      computerEventTriggeredRef.current = false;
    }
  }, [player.position, player.size.x, player.size.y, gameStatus, triggerObjectEvent]);

  const clearPrompt = useCallback(() => {
    setGameEventMessage(null);
    setActivePrompt(null);
  }, []);

  return {
    gameEventMessage,
    setGameEventMessage,
    activePrompt,
    setActivePrompt,
    clearPrompt,
    discoveredIds,
    xpToast,
    resetQuests,
    triggerObjectEvent,
  };
};
