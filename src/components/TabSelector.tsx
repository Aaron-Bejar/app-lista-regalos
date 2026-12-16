import { motion, useReducedMotion } from "motion/react";
import { owners, type OwnerId } from "../data/gifts";
import { getContrastInk, type ListTab } from "../utils/giftHelpers";

interface TabOption {
  id: ListTab;
  label: string;
  count: number;
  accent?: string;
}

interface TabSelectorProps {
  activeTab: ListTab;
  onSelectTab: (tab: ListTab) => void;
  counts: Record<ListTab, number>;
}

export function TabSelector({
  activeTab,
  onSelectTab,
  counts,
}: TabSelectorProps) {
  const reduceMotion = useReducedMotion();

  const tabs: TabOption[] = [
    {
      id: "todos",
      label: "Todos",
      count: counts.todos,
    },
    ...(Object.keys(owners) as OwnerId[]).map((id) => ({
      id,
      label: owners[id].label,
      count: counts[id],
      accent: owners[id].accent,
    })),
  ];

  return (
    <nav aria-label="Selector de listas">
      <div
        role="tablist"
        aria-label="Listas de regalos"
        className="grid grid-cols-1 gap-2 rounded-2xl border border-[#FFFDF9]/15 bg-[#0D2A1F]/80 p-2 shadow-lg backdrop-blur-md sm:grid-cols-3"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const activeInk = tab.accent ? getContrastInk(tab.accent) : undefined;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex min-h-[56px] items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3D06B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A2118] sm:justify-center sm:px-5 ${
                isActive
                  ? tab.accent
                    ? ""
                    : "text-[#0A2118]"
                  : "text-[#FFFDF9]/80 hover:text-[#FFFDF9]"
              }`}
              style={
                isActive && tab.accent
                  ? { color: activeInk }
                  : undefined
              }
            >
              {isActive && (
                <motion.span
                  layoutId="active-list-tab-indicator"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 380, damping: 32 }
                  }
                  className={`absolute inset-0 rounded-xl shadow-sm ${
                    tab.accent ? "" : "bg-[#FFFDF9]"
                  }`}
                  style={
                    tab.accent
                      ? { backgroundColor: tab.accent }
                      : undefined
                  }
                  aria-hidden="true"
                />
              )}

              <span className="relative z-10 text-base font-semibold whitespace-nowrap sm:text-lg">
                {tab.label}
              </span>

              <span
                className={`relative z-10 inline-flex min-w-[28px] items-center justify-center rounded-full px-2 py-0.5 text-xs font-semibold tabular-nums ${
                  isActive
                    ? tab.accent
                      ? "bg-black/15 text-current"
                      : "bg-[#0A2118]/10 text-[#0A2118]"
                    : "bg-[#FFFDF9]/10 text-[#FFFDF9]/85"
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
