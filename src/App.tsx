import { useState, useEffect } from "react";
import { AlchemicalItem, Achievement, ElementType, RarityType } from "./types";
import { STARTER_ITEMS, INITIAL_ACHIEVEMENTS } from "./data";
import ForgeCircle from "./components/ForgeCircle";
import InventoryBag from "./components/InventoryBag";
import DiscoveredCodex from "./components/DiscoveredCodex";
import AchievementsPanel from "./components/AchievementsPanel";
import ItemCard from "./components/ItemCard";
import {
  Flame,
  BookOpen,
  BookmarkCheck,
  Backpack,
  RotateCcw,
  Sparkles,
  HelpCircle,
  Award,
  Database,
  X,
  AlertCircle,
} from "lucide-react";

export default function App() {
  // Navigation Tabs
  const [activeTab, setActiveTab] = useState<"forge" | "codex" | "achievements">("forge");

  // Alchemical Items Inventory & Discoveries
  const [discoveries, setDiscoveries] = useState<AlchemicalItem[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [customSummonedIdCounter, setCustomSummonedIdCounter] = useState<number>(0);

  // Active slots in Forge Hearth
  const [leftSlot, setLeftSlot] = useState<AlchemicalItem | null>(null);
  const [rightSlot, setRightSlot] = useState<AlchemicalItem | null>(null);

  // Animation & Fusion Processes
  const [isFusing, setIsFusing] = useState(false);
  const [fusionMessage, setFusionMessage] = useState("");
  const [fusionStep, setFusionStep] = useState(0);
  const [fusedResult, setFusedResult] = useState<AlchemicalItem | null>(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [achievementNotification, setAchievementNotification] = useState<string | null>(null);
  const [isSandboxMode, setIsSandboxMode] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // 1. Load data from LocalStorage on mount
  useEffect(() => {
    try {
      const savedDocs = localStorage.getItem("alchemical_discoveries");
      if (savedDocs) {
        setDiscoveries(JSON.parse(savedDocs));
      }

      const savedAchievements = localStorage.getItem("alchemical_achievements");
      if (savedAchievements) {
        const decoded: Achievement[] = JSON.parse(savedAchievements);
        // Sync any missing achievements with initial
        const synced = INITIAL_ACHIEVEMENTS.map((initial) => {
          const match = decoded.find((d) => d.id === initial.id);
          return match ? { ...initial, unlocked: match.unlocked } : initial;
        });
        setAchievements(synced);
      } else {
        setAchievements(INITIAL_ACHIEVEMENTS);
      }

      const savedCounter = localStorage.getItem("alchemical_summon_counter");
      if (savedCounter) {
        setCustomSummonedIdCounter(parseInt(savedCounter, 10));
      }
    } catch (e) {
      console.error("Failed to load alchemical memories from LocalStorage:", e);
      setAchievements(INITIAL_ACHIEVEMENTS);
    }
  }, []);

  // 2. Persist state changes in LocalStorage
  const saveDiscoveries = (newDiscoveries: AlchemicalItem[]) => {
    setDiscoveries(newDiscoveries);
    localStorage.setItem("alchemical_discoveries", JSON.stringify(newDiscoveries));
  };

  const saveAchievements = (newAchievements: Achievement[]) => {
    setAchievements(newAchievements);
    localStorage.setItem("alchemical_achievements", JSON.stringify(newAchievements));
  };

  // Helper: All current usable inventory items (Starters + Dynamic Discoveries)
  const allInventoryItems = [...STARTER_ITEMS, ...discoveries];
  const inventoryIdsSet = new Set(allInventoryItems.map((item) => item.id));

  // Remove item from a forge slot
  const handleRemoveFromForge = (slot: "left" | "right") => {
    if (slot === "left") setLeftSlot(null);
    if (slot === "right") setRightSlot(null);
  };

  // Load parent items into slots for recreate recipe feature in Codex
  const handleRecreateFusion = (itemAId: string, itemBId: string) => {
    const itemA = allInventoryItems.find((i) => i.id === itemAId);
    const itemB = allInventoryItems.find((i) => i.id === itemBId);

    if (itemA && itemB) {
      setLeftSlot(itemA);
      setRightSlot(itemB);
      setActiveTab("forge");
    }
  };

  // Assign item to vacant/intended forge slots
  const handleAssignToForge = (item: AlchemicalItem, slot: "left" | "right") => {
    if (slot === "left") {
      setLeftSlot(item);
      if (rightSlot?.id === item.id) setRightSlot(null); // prevent duplicate assignment
    } else {
      setRightSlot(item);
      if (leftSlot?.id === item.id) setLeftSlot(null); // prevent duplicate assignment
    }
  };

  // Helper to generate a dynamic custom everyday object slot holder
  const handleSummonCustomItem = (name: string, slot: "left" | "right") => {
    const nextId = customSummonedIdCounter + 1;
    setCustomSummonedIdCounter(nextId);
    localStorage.setItem("alchemical_summon_counter", nextId.toString());

    // Generate a simple Common item mock representing the customized summoning object
    const summoned: AlchemicalItem = {
      id: `custom_${nextId}`,
      name: name,
      description: `A customized everyday object materialized out of high-density wizard portals. It has a slightly greasy feel.`,
      rarity: "Common",
      element: "Junk",
      bonusEffect: "+1 Squeak Factor",
      category: "Junk",
      isStarter: false,
    };

    if (slot === "left") {
      setLeftSlot(summoned);
    } else {
      setRightSlot(summoned);
    }
  };

  // Step-by-step incantations during fusion to look highly premium
  useEffect(() => {
    if (!isFusing) return;

    const incantations = [
      "Stoking the forge embers...",
      "Weaving structural lay-lines...",
      "Resolving quantum atomic molecular paradoxes...",
      "Formulating whimsical secondary bonuses...",
      "Finalizing crystalline fantasy structure...",
    ];

    setFusionMessage(incantations[0]);
    setFusionStep(1);

    const timer = setInterval(() => {
      setFusionStep((prev) => {
        if (prev >= incantations.length) {
          clearInterval(timer);
          return prev;
        }
        setFusionMessage(incantations[prev]);
        return prev + 1;
      });
    }, 1200);

    return () => clearInterval(timer);
  }, [isFusing]);

  // Ignite fusion logic
  const handleIgniteForge = async () => {
    if (!leftSlot || !rightSlot || isFusing) return;

    setIsFusing(true);
    setErrorMessage("");
    setFusedResult(null);

    try {
      const response = await fetch("/api/fuse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          itemA: leftSlot.name,
          itemB: rightSlot.name,
        }),
      });

      if (!response.ok) {
        throw new Error("Cauldron overflowed! The alchemical combination was unstable.");
      }

      const data = await response.json();

      setIsSandboxMode(data.isSandbox);

      // Construct final item definition
      const dynamicItem: AlchemicalItem = {
        id: `fused_${Date.now()}`,
        name: data.name,
        description: data.description,
        rarity: data.rarity as RarityType,
        element: data.element as ElementType,
        bonusEffect: data.bonusEffect,
        category: data.category,
        isStarter: false,
        fusedFrom: [leftSlot.id, rightSlot.id],
        fusedAt: Date.now(),
      };

      // Add delay to let the incantations finish smoothly before showing output
      setTimeout(() => {
        setFusedResult(dynamicItem);
        setIsFusing(false);
        setShowResultModal(true);
      }, 5000);

    } catch (err: any) {
      console.error(err);
      setIsFusing(false);
      setErrorMessage(err.message || "An error occurred in the alchemical hearth.");
    }
  };

  // Claim Fused Item to Spellbook!
  const handleClaimItem = () => {
    if (!fusedResult) return;

    // Check if an item with the exactly identical name already exists to prevent duplicate spam
    const alreadyDiscovered = discoveries.find(
      (item) => item.name.toLowerCase() === fusedResult.name.toLowerCase()
    );

    let updatedDiscoveries = [...discoveries];

    if (!alreadyDiscovered) {
      updatedDiscoveries = [fusedResult, ...discoveries];
      saveDiscoveries(updatedDiscoveries);
    }

    // Clear hearth slots
    setLeftSlot(null);
    setRightSlot(null);
    setShowResultModal(false);
    setFusedResult(null);

    // Trigger Achievements check
    checkAchievements(updatedDiscoveries);
  };

  // Achievements validation algorithm
  const checkAchievements = (currentDiscovered: AlchemicalItem[]) => {
    let changed = false;
    const newAchievements = achievements.map((ach) => {
      if (ach.unlocked) return ach;

      let unlocked = false;

      if (ach.requirementType === "discover_count") {
        unlocked = currentDiscovered.length >= (ach.requirementValue as number);
      } else if (ach.requirementType === "rarity") {
        unlocked = currentDiscovered.some((item) => item.rarity === ach.requirementValue);
      } else if (ach.requirementType === "element") {
        unlocked = currentDiscovered.some(
          (item) => item.element === ach.requirementValue || (ach.requirementValue === "Cosmic" && item.element === "Aether")
        );
      } else if (ach.requirementType === "custom") {
        if (ach.requirementValue === "tech_epic") {
          unlocked = currentDiscovered.some(
            (item) => item.element === "Tech" && (item.rarity === "Epic" || item.rarity === "Legendary")
          );
        }
      }

      if (unlocked) {
        changed = true;
        ach.unlocked = true;
        // Trigger a banner toast
        triggerAchievementBanner(ach.title);
      }

      return ach;
    });

    if (changed) {
      saveAchievements(newAchievements);
    }
  };

  const triggerAchievementBanner = (title: string) => {
    setAchievementNotification(title);
    setTimeout(() => {
      setAchievementNotification(null);
    }, 4500);
  };

  // Reset entire alchemical record and stats
  const handleWipeSave = () => {
    const conf = window.confirm(
      "Are you sure you want to clear your spellbook and reset your alchemy bag to the 12 base starter artifacts? This process is irreversible."
    );
    if (conf) {
      localStorage.removeItem("alchemical_discoveries");
      localStorage.removeItem("alchemical_achievements");
      localStorage.removeItem("alchemical_summon_counter");
      setDiscoveries([]);
      setAchievements(INITIAL_ACHIEVEMENTS.map((a) => ({ ...a, unlocked: false })));
      setLeftSlot(null);
      setRightSlot(null);
      setCustomSummonedIdCounter(0);
      setErrorMessage("");
      setFusedResult(null);
      setShowResultModal(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0502] text-[#e2e8f0] flex flex-col font-sans selection:bg-amber-500/20 selection:text-amber-400 relative overflow-x-hidden">
      
      {/* Immersive Atmospheric background glows */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-orange-950/20 rounded-full blur-[120px] pointer-events-none select-none z-0" />
      <div className="absolute right-[-100px] bottom-[-100px] w-[600px] h-[600px] bg-purple-950/20 rounded-full blur-[150px] pointer-events-none select-none z-0" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px] pointer-events-none select-none z-0" />

      {/* Mystical Header Banner with immersive glassmorphism */}
      <header className="border-b border-zinc-800/40 bg-zinc-950/40 backdrop-blur-md sticky top-0 z-40 px-6 py-5 flex flex-col md:flex-row justify-between items-center gap-4 relative">
        <div className="flex items-center gap-3.5" id="brand-logo-container">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-amber-600 to-amber-700 flex items-center justify-center shadow-[0_0_20px_rgba(217,119,6,0.3)] border border-amber-400/30">
            <Flame className="w-5 .5 text-zinc-950 animate-pulse" />
          </div>
          <div>
            <h1 className="font-serif text-3xl font-extrabold tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-b from-amber-200 to-amber-500 drop-shadow-lg leading-none">
              The Alchemical Forge
            </h1>
            <p className="text-[11px] font-sans tracking-widest text-amber-500/70 italic uppercase mt-1 select-none">
              Master of Molecular Fusion
            </p>
          </div>
        </div>

        {/* Modular Tabs Navigation */}
        <nav className="flex items-center gap-1.5 bg-zinc-950/80 border border-zinc-800/60 p-1.5 rounded-xl z-10 shadow-2xl" id="main-navigation">
          <button
            id="tab-forge"
            onClick={() => setActiveTab("forge")}
            className={`px-4.5 py-2 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-2 ${
              activeTab === "forge"
                ? "bg-amber-600/20 border border-amber-500/30 text-amber-400 font-bold shadow-[0_0_15px_rgba(217,119,6,0.1)]"
                : "text-zinc-400 hover:text-zinc-200 border border-transparent"
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>Transmute Hearth</span>
          </button>
          <button
            id="tab-codex"
            onClick={() => setActiveTab("codex")}
            className={`px-4.5 py-2 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-2 ${
              activeTab === "codex"
                ? "bg-amber-600/20 border border-amber-500/30 text-amber-400 font-bold shadow-[0_0_15px_rgba(217,119,6,0.1)]"
                : "text-zinc-400 hover:text-zinc-200 border border-transparent"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Discoveries Codex ({discoveries.length})</span>
          </button>
          <button
            id="tab-achievements"
            onClick={() => setActiveTab("achievements")}
            className={`px-4.5 py-2 rounded-lg text-xs font-mono font-bold transition-all flex items-center gap-2 ${
              activeTab === "achievements"
                ? "bg-amber-600/20 border border-amber-500/30 text-amber-400 font-bold shadow-[0_0_15px_rgba(217,119,6,0.1)]"
                : "text-zinc-400 hover:text-zinc-200 border border-transparent"
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>Achievements Vault</span>
          </button>
        </nav>

        {/* Global Settings & Reset panel */}
        <div className="flex gap-2.5 z-10">
          <button
            id="wipe-save-button"
            onClick={handleWipeSave}
            title="Wipe alchemical save history and reset bag"
            className="text-zinc-400 hover:text-red-400 text-xs font-mono py-2 px-3.5 rounded-lg border border-zinc-800 bg-zinc-950/40 hover:bg-zinc-900/60 transition-all flex items-center gap-2"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Wipe Codex</span>
          </button>
        </div>
      </header>

      {/* Main Sandbox alert notice */}
      {isSandboxMode && (
        <div
          id="sandbox-banner"
          className="bg-amber-500/5 border-b border-amber-500/10 text-amber-500/90 py-2.5 px-6 flex items-center justify-between text-xs font-sans gap-3 max-w-7xl mx-auto w-full mt-4 rounded-xl"
        >
          <div className="flex items-center gap-2" id="sandbox-banner-contents">
            <AlertCircle className="w-4 h-4 animate-bounce text-amber-500 shrink-0" />
            <span>
              <strong>Dormant AI Ley-lines (Sandbox Fallback Mode active):</strong> True Gemini API Keys are missing in secrets panel. The forge is synthesizing pseudo-random fusions. Complete bindings via <strong>Settings &gt; Secrets</strong> to wake the true alchemical AI.
            </span>
          </div>
          <button
            id="close-sandbox-banner-btn"
            onClick={() => setIsSandboxMode(false)}
            className="text-amber-500 hover:text-amber-400 font-bold"
          >
            ✕
          </button>
        </div>
      )}

      {/* Primary Body Content Grid */}
      <main className="flex-grow p-6 max-w-7xl mx-auto w-full flex flex-col gap-6" id="app-main-body">
        
        {/* Error message slot */}
        {errorMessage && (
          <div
            id="error-banner"
            className="bg-red-950/40 border border-red-500/20 rounded-xl p-4 flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
            <div className="flex-grow">
              <h4 className="font-bold text-red-400 text-sm">Alchemical Reaction Failure</h4>
              <p className="text-xs text-red-300/80 leading-relaxed mt-0.5">{errorMessage}</p>
            </div>
            <button
              onClick={() => setErrorMessage("")}
              className="text-red-400 hover:text-red-300"
            >
              ✕
            </button>
          </div>
        )}

        {/* Render Tab Toggles */}
        {activeTab === "forge" && (
          <div className="flex flex-col gap-6" id="forge-deck-layout">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Left Side: Alalchemy Instructions & Lore panel */}
              <div className="lg:col-span-4 flex flex-col justify-between bg-zinc-950/40 border border-zinc-900 rounded-2xl p-5" id="alchemy-guide-card">
                <div>
                  <h3 className="font-serif text-lg font-bold text-zinc-200 mb-3 flex items-center gap-1.5 select-none">
                    <Database className="w-4 h-4 text-amber-500" />
                    <span>The Laws of Combining</span>
                  </h3>
                  <div className="text-xs text-zinc-400 leading-relaxed font-sans space-y-3">
                    <p>
                      Welcome, Adept, to the <strong>Alchemical Forge</strong>. Here, mundane everyday materials are fused into mythical curios of immense (and highly questionable) value.
                    </p>
                    <p>
                      <strong>How to Transmute:</strong>
                    </p>
                    <ul className="list-decimal list-inside space-y-1.5 pl-1">
                      <li>Select any item from your <strong>Alchemy Bag</strong> below.</li>
                      <li>Equip it into the <strong>Left Slot</strong> or <strong>Right Slot</strong>.</li>
                      <li>Alternatively, you can summon a custom object via the <strong>Summoning Portal</strong>.</li>
                      <li>Unleash the spell by triggering <strong>FUSE RECIPE</strong>.</li>
                    </ul>
                    <p>
                      Newly synthesized fusions will be cataloged in your permanent <strong>Discoveries Codex</strong>, allowing you to use them again as inputs for an infinite cascading tree of alchemical anomalies!
                    </p>
                  </div>
                </div>

                <div className="border-t border-zinc-900 pt-4 mt-6 bg-zinc-950/20 p-3 rounded-xl flex items-center gap-3">
                  <div className="text-2xl animate-bounce">🧙‍♂️</div>
                  <div className="text-[10px] font-sans text-zinc-500 leading-snug">
                    "Only in the fusion of the disposable and the damp does legendary wisdom truly manifest." <br /> — <span className="font-serif text-zinc-400">Archmage Porridgyn</span>
                  </div>
                </div>
              </div>

              {/* Right Side: Fusion Forge Core hearth */}
              <div className="lg:col-span-8">
                <ForgeCircle
                  leftItem={leftSlot}
                  rightItem={rightSlot}
                  onRemoveItem={handleRemoveFromForge}
                  onIgnite={handleIgniteForge}
                  isFusing={isFusing}
                  onSummonCustom={handleSummonCustomItem}
                />
              </div>
            </div>

            {/* Bottom Inventory grid */}
            <InventoryBag
              items={allInventoryItems}
              onAddToForge={handleAssignToForge}
              leftSlotItem={leftSlot}
              rightSlotItem={rightSlot}
            />
          </div>
        )}

        {activeTab === "codex" && (
          <div id="codex-deck-layout">
            <DiscoveredCodex
              discoveredItems={discoveries}
              allItems={allInventoryItems}
              onRecreateFusion={handleRecreateFusion}
              inventoryIds={inventoryIdsSet}
            />
          </div>
        )}

        {activeTab === "achievements" && (
          <div id="achievements-deck-layout">
            <AchievementsPanel achievements={achievements} />
          </div>
        )}
      </main>

      {/* Incantations Fullscreen Overlay during Fusion process */}
      {isFusing && (
        <div
          id="incantation-screen"
          className="fixed inset-0 z-50 bg-zinc-950/95 flex flex-col items-center justify-center p-6 text-center"
        >
          {/* Animated runic background core */}
          <div className="relative w-72 h-72 flex items-center justify-center mb-8">
            <svg
              className="absolute inset-0 w-full h-full text-amber-500 opacity-20 rune-rotate"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 100 100"
            >
              <circle cx="50" cy="50" r="45" strokeDasharray="3,3" />
              <circle cx="50" cy="50" r="35" />
              <polygon points="50,10 85,80 15,80" />
            </svg>
            <svg
              className="absolute inset-0 w-full h-full text-red-500 opacity-25 rune-rotate-reverse"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 100 100"
            >
              <polygon points="50,90 85,20 15,20" />
            </svg>

            {/* Glowing magic center globe */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-600 via-orange-500 to-red-600 shadow-[0_0_50px_rgba(239,68,68,0.6)] flex items-center justify-center border border-amber-400 animate-pulse forge-pulse">
              <Flame className="w-10 h-10 text-amber-200 animate-bounce" />
            </div>
          </div>

          <div className="max-w-md" id="incantation-text-block">
            <h2 className="font-serif text-2xl font-black text-amber-500 tracking-wider mb-2 uppercase drop-shadow-[0_2px_10px_rgba(245,158,11,0.3)]">
              Cauldron Churning
            </h2>
            <div className="flex justify-center items-center gap-1.5 text-zinc-300 font-mono text-xs mb-6">
              <span>Transmuting Ley-lines</span>
              <span className="flex gap-1">
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-bounce" />
              </span>
            </div>

            {/* Incantation loading slider */}
            <div className="w-60 h-1 bg-zinc-900 border border-zinc-800 rounded-full overflow-hidden mx-auto mb-4">
              <div
                className="bg-gradient-to-r from-amber-500 to-red-500 h-full transition-all duration-1000"
                style={{ width: `${(fusionStep / 5) * 100}%` }}
              />
            </div>

            <p id="active-incantation-step" className="text-zinc-400 text-sm font-sans font-medium h-6 animate-pulse">
              "{fusionMessage}"
            </p>
          </div>
        </div>
      )}

      {/* Majestic Result Dialog Overlay once complete */}
      {showResultModal && fusedResult && (
        <div
          id="fusion-result-overlay"
          className="fixed inset-0 z-50 bg-zinc-950/90 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            id="result-panel-block"
            className="bg-black/95 border-2 border-amber-500/40 max-w-md w-full rounded-2xl p-6 md:p-8 flex flex-col items-center text-center shadow-2xl relative shadow-orange-950/20"
          >
            {/* Ambient burst particles in background */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-orange-500/5 blur-3xl pointer-events-none rounded-full" />

            <div className="relative mb-5" id="sparkle-badge-effect">
              <div className="absolute inset-0 bg-amber-500/25 blur-xl rounded-full scale-110" />
              <div className="w-16 h-16 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-amber-400 animate-spin" />
              </div>
            </div>

            <div className="text-[10px] tracking-widest font-mono font-bold text-amber-500 uppercase mb-1">
              Transmutation Complete!
            </div>
            <h2 className="font-serif text-2xl font-black text-zinc-100 uppercase tracking-wide leading-tight mb-6">
              A New Curio Manifests!
            </h2>

            {/* Beautiful Item Card inside modal */}
            <div className="w-full mb-8">
              <ItemCard item={fusedResult} />
            </div>

            {/* Parent pedigree stats */}
            <div className="bg-zinc-900/40 border border-zinc-900 rounded-xl p-3 w-full flex items-center justify-center gap-3 mb-6 text-xs font-mono text-zinc-500">
              <span>Materials:</span>
              <span className="text-zinc-400">{leftSlot?.name.split(" ")[0]}</span>
              <span>+</span>
              <span className="text-zinc-400">{rightSlot?.name.split(" ")[0]}</span>
            </div>

            {/* Accept action click buttons */}
            <button
              id="claim-result-item-btn"
              onClick={handleClaimItem}
              className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-amber-950 hover:brightness-110 border-t border-amber-400 py-3 rounded-lg font-serif text-sm font-extrabold uppercase tracking-widest transition-all duration-200 active:scale-95 shadow-lg shadow-orange-950/20"
            >
              Claim to Alchemy Spellbook
            </button>
          </div>
        </div>
      )}

      {/* Floating unlock achievements notification toast */}
      {achievementNotification && (
        <div
          id="toast-achievement"
          className="fixed bottom-6 right-6 z-50 bg-zinc-950 border-2 border-amber-500 rounded-xl p-4 flex items-center gap-4 shadow-2xl animate-bounce shadow-amber-950/30 max-w-sm"
        >
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
            <Award className="w-6 h-6 text-amber-400 animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-500 block">
              Achievement Unlocked!
            </span>
            <h4 className="font-serif text-sm font-bold text-zinc-150 leading-tight">
              {achievementNotification}
            </h4>
          </div>
        </div>
      )}

      {/* Immersive Footer Controls & Stats from the Design Spec */}
      <footer className="relative z-10 px-6 md:px-12 py-6 flex flex-col sm:flex-row justify-between items-center gap-6 border-t border-zinc-800/50 bg-black/40 backdrop-blur-md mt-auto" id="immersive-footer-controls">
        <div className="flex gap-8 items-center" id="footer-stats-block">
          <div className="flex flex-col select-none">
            <span className="text-zinc-500 text-[10px] uppercase tracking-widest font-mono">Mana Reserve</span>
            <div className="flex gap-1.5 mt-1.5">
              {/* Mana filled bars representation based on discoveries count */}
              {[1, 2, 3, 4, 5].map((idx) => {
                const filled = discoveries.length >= idx * 2 || idx <= 3; // base 3 filled plus extra for discoveries
                return (
                  <div
                    key={idx}
                    className={`w-4 h-1.5 rounded-full transition-all duration-300 ${
                      filled ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.6)]" : "bg-zinc-800"
                    }`}
                  />
                );
              })}
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-zinc-500 text-[10px] uppercase tracking-widest font-mono">Inventory</span>
            <span className="text-amber-100 font-mono text-sm font-semibold mt-1">
              {allInventoryItems.length} / 50
            </span>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            id="footer-view-grimoire"
            onClick={() => setActiveTab("codex")}
            className="px-5 py-2 border border-zinc-700 hover:border-amber-500/50 rounded-lg hover:bg-zinc-900 text-xs font-mono tracking-wide text-zinc-200 hover:text-amber-400 transition-all active:scale-95 cursor-pointer"
          >
            View Grimoire
          </button>
          <button
            id="footer-clear-pedestal"
            onClick={() => {
              setLeftSlot(null);
              setRightSlot(null);
            }}
            className="px-5 py-2 bg-zinc-100 hover:bg-white text-zinc-950 font-bold rounded-lg text-xs font-mono tracking-wide transition-all active:scale-95 cursor-pointer"
          >
            Clear Pedestal
          </button>
        </div>
      </footer>

      {/* Medieval footer copyright */}
      <footer className="py-4 text-center bg-black/60 border-t border-zinc-950" id="ancient-signature">
        <p className="text-[10px] font-mono text-zinc-650 leading-relaxed uppercase tracking-widest select-none">
          Alchemical Forge Crafting-Engine · Powered by Gemini LLM Transmuter
        </p>
      </footer>
    </div>
  );
}
