import { useState } from "react";
import { AlchemicalItem } from "../types";
import { BookOpen, Search, ArrowRight, Sparkles, Wand2 } from "lucide-react";
import { getRarityStyles } from "./ItemCard";

interface DiscoveredCodexProps {
  discoveredItems: AlchemicalItem[]; // Only items that were created via fusion
  allItems: AlchemicalItem[]; // The full list, to find ingredient names
  onRecreateFusion: (itemAId: string, itemBId: string) => void;
  inventoryIds: Set<string>; // To see if ingredients are available
}

export default function DiscoveredCodex({
  discoveredItems,
  allItems,
  onRecreateFusion,
  inventoryIds,
}: DiscoveredCodexProps) {
  const [search, setSearch] = useState("");

  const filteredDiscovered = discoveredItems.filter((item) => {
    return (
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase())
    );
  });

  const getIngredientName = (id: string) => {
    const found = allItems.find((i) => i.id === id);
    return found ? found.name : id.replace(/_/g, " ");
  };

  const getIngredientRarity = (id: string) => {
    const found = allItems.find((i) => i.id === id);
    return found ? found.rarity : "Common";
  };

  return (
    <div className="bg-zinc-950/80 border border-zinc-800 rounded-2xl p-6 shadow-2xl" id="discovered-codex">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6" id="codex-header-container">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-400" />
          <h2 className="font-serif text-xl font-bold text-zinc-100 tracking-wide">
            The Alchemist's Codex ({discoveredItems.length} Fusions Mapped)
          </h2>
        </div>

        <div className="relative w-full sm:w-64" id="codex-search-container">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="codex-search-field"
            type="text"
            placeholder="Search custom recipes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-indigo-500/50 rounded-lg py-2 pl-9 pr-4 text-sm text-zinc-200 placeholder-zinc-500 outline-none focus:ring-1 focus:ring-indigo-500/30 transition-all font-sans"
          />
        </div>
      </div>

      {/* Recipe List */}
      <div className="max-h-[400px] overflow-y-auto rounded-xl border border-zinc-900/80 bg-zinc-900/20 custom-scrollbar pr-1" id="codex-list-container">
        {filteredDiscovered.length > 0 ? (
          <div className="divide-y divide-zinc-900" id="codex-recipe-rows">
            {filteredDiscovered.map((item) => {
              const rStyles = getRarityStyles(item.rarity);
              const parentA = item.fusedFrom?.[0];
              const parentB = item.fusedFrom?.[1];

              // Check if both ingredients are currently available in inventory
              const canRecreate = parentA && parentB && inventoryIds.has(parentA) && inventoryIds.has(parentB);

              return (
                <div key={item.id} id={`recipe-row-${item.id}`} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-zinc-900/30 transition-colors">
                  
                  {/* Left Side: Parent Ingredients Formula */}
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    {parentA && (
                      <div className="flex items-center gap-1.5 bg-zinc-950/70 border border-zinc-800/80 px-2.5 py-1.5 rounded-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                        <span className="text-xs text-zinc-300 truncate max-w-[120px]" title={getIngredientName(parentA)}>
                          {getIngredientName(parentA)}
                        </span>
                      </div>
                    )}

                    <span className="text-zinc-600 font-bold text-xs font-mono">+</span>

                    {parentB && (
                      <div className="flex items-center gap-1.5 bg-zinc-950/70 border border-zinc-800/80 px-2.5 py-1.5 rounded-lg">
                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                        <span className="text-xs text-zinc-300 truncate max-w-[120px]" title={getIngredientName(parentB)}>
                          {getIngredientName(parentB)}
                        </span>
                      </div>
                    )}

                    <ArrowRight className="w-4 h-4 text-zinc-600" />

                    {/* Result Pill */}
                    <div className={`flex items-center gap-1.5 border px-2.5 py-1.5 rounded-lg ${rStyles.bg}`}>
                      <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
                      <span className={`text-xs font-serif font-bold ${rStyles.text}`}>{item.name}</span>
                    </div>
                  </div>

                  {/* Right Side: Quick Action or Status */}
                  <div className="flex items-center gap-2.5 justify-end">
                    {parentA && parentB && (
                      <button
                        id={`recreate-btn-${item.id}`}
                        onClick={() => onRecreateFusion(parentA, parentB)}
                        disabled={!canRecreate}
                        className={`font-mono text-xs font-bold py-2 px-3 rounded-lg flex items-center gap-1.5 transition-all ${
                          canRecreate
                            ? "bg-indigo-650/80 text-indigo-100 hover:bg-indigo-600 active:scale-95 border border-indigo-500/20 shadow-lg shadow-indigo-950/30"
                            : "bg-zinc-900 border border-transparent text-zinc-650 cursor-not-allowed"
                        }`}
                        title={
                          canRecreate
                            ? "Instantly load both parent ingredients into the forge hearth"
                            : "One or both ingredients are currently missing from your alchemy bag"
                        }
                      >
                        <Wand2 className="w-3.5 h-3.5" />
                        <span>{canRecreate ? "Load Formula" : "Formula Locked"}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="py-16 text-center text-zinc-500 flex flex-col items-center justify-center">
            <BookOpen className="w-12 h-12 mb-3 text-zinc-800 opacity-50" />
            <h4 className="text-base font-serif font-semibold text-zinc-400">Empty Recipe Parchment</h4>
            <p className="text-xs text-zinc-500 max-w-sm mt-1 mx-auto leading-relaxed">
              No dynamic fusions have been unlocked yet. Ignite the Forge at least once to record your first customized magical formula in this tome!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
