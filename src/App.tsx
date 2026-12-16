import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from "motion/react";
import { ChristmasBackdrop } from "./components/ChristmasBackdrop";
import { GiftCard } from "./components/GiftCard";
import { TabSelector } from "./components/TabSelector";
import { gifts, owners, type Gift, type OwnerId } from "./data/gifts";
import {
  buildTabSearchPath,
  getHeroContent,
  parseTabFromSearch,
  type ListTab,
} from "./utils/giftHelpers";

const OWNER_ORDER: readonly OwnerId[] = ["aaron", "abuelo"];

export function App() {
  const [activeTab, setActiveTab] = useState<ListTab>(() =>
    typeof window !== "undefined" ? parseTabFromSearch(window.location.search) : "todos"
  );
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handlePopState = () => {
      setActiveTab(parseTabFromSearch(window.location.search));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const tabCounts = useMemo<Record<ListTab, number>>(
    () => ({
      todos: gifts.length,
      aaron: gifts.filter((g) => g.owner === "aaron").length,
      abuelo: gifts.filter((g) => g.owner === "abuelo").length,
    }),
    []
  );

  const giftsInTab = useMemo<Gift[]>(() => {
    if (activeTab === "todos") return gifts;
    return gifts.filter((gift) => gift.owner === activeTab);
  }, [activeTab]);

  const groupedGifts = useMemo(() => {
    return OWNER_ORDER.map((ownerId) => ({
      ownerId,
      owner: owners[ownerId],
      items: gifts.filter((gift) => gift.owner === ownerId),
    })).filter((group) => group.items.length > 0);
  }, []);

  const hero = useMemo(() => getHeroContent(activeTab), [activeTab]);
  const isGrandpaTab = activeTab === "abuelo";

  const handleSelectTab = (nextTab: ListTab) => {
    if (nextTab === activeTab) return;
    setActiveTab(nextTab);

    const nextPath = buildTabSearchPath(nextTab);
    window.history.pushState({ lista: nextTab }, "", nextPath);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-[100dvh] text-[#FFFDF9]">
        <ChristmasBackdrop />

        <div className="relative z-[1] mx-auto w-full max-w-6xl px-4 pb-16 pt-8 sm:px-6 sm:pt-12 lg:px-8">
          {/* Hero */}
          <header className="pb-6 sm:pb-8">
            <div className="min-w-0">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activeTab}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { duration: 0.22, ease: [0.16, 1, 0.3, 1] }
                  }
                >
                  <h1
                    className={`font-bold tracking-tight text-[#FFFDF9] ${
                      isGrandpaTab
                        ? "text-3xl leading-[1.1] sm:text-5xl"
                        : "text-3xl leading-[1.1] sm:text-4xl lg:text-5xl"
                    }`}
                  >
                    {hero.title}
                  </h1>

                  <p
                    className={`mt-3 max-w-[62ch] text-[#FFFDF9]/80 ${
                      isGrandpaTab
                        ? "text-lg leading-relaxed sm:text-xl"
                        : "text-base leading-relaxed sm:text-lg"
                    }`}
                  >
                    {hero.intro}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </header>

          {/* Selector tipo pestanas grandes debajo del hero */}
          <section aria-label="Cambiar de lista">
            <TabSelector
              activeTab={activeTab}
              onSelectTab={handleSelectTab}
              counts={tabCounts}
            />
          </section>

          {/* Lista de regalos */}
          <main className="mt-8">
            {activeTab === "todos" ? (
              <div className="space-y-12">
                {groupedGifts.map(({ ownerId, owner, items }) => {
                  const isGroupGrandpa = ownerId === "abuelo";

                  return (
                    <section
                      key={ownerId}
                      aria-labelledby={`section-heading-${ownerId}`}
                    >
                      <div className="mb-5 flex items-center gap-3 border-b border-[#FFFDF9]/15 pb-3">
                        <span
                          aria-hidden="true"
                          className={`rounded-full ${
                            isGroupGrandpa ? "h-8 w-2" : "h-7 w-1.5"
                          }`}
                          style={{ backgroundColor: owner.accent }}
                        />
                        <div>
                          <h2
                            id={`section-heading-${ownerId}`}
                            className={`font-bold tracking-tight text-[#FFFDF9] ${
                              isGroupGrandpa ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                            }`}
                          >
                            {owner.label}
                          </h2>
                          <p className="text-sm text-[#FFFDF9]/75">
                            {items.length}{" "}
                            {items.length === 1 ? "opcion" : "opciones"}
                          </p>
                        </div>
                      </div>

                      <div
                        className={`grid grid-cols-1 gap-6 ${
                          isGroupGrandpa
                            ? "md:grid-cols-2"
                            : "md:grid-cols-2 lg:grid-cols-3"
                        }`}
                      >
                        {items.map((gift) => (
                          <GiftCard
                            key={gift.id}
                            gift={gift}
                            comfortableMode={isGroupGrandpa}
                          />
                        ))}
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : (
              <div
                className={`grid grid-cols-1 ${
                  isGrandpaTab
                    ? "gap-7 md:grid-cols-2"
                    : "gap-6 md:grid-cols-2 lg:grid-cols-3"
                }`}
              >
                {giftsInTab.map((gift) => (
                  <GiftCard
                    key={gift.id}
                    gift={gift}
                    comfortableMode={isGrandpaTab}
                  />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
