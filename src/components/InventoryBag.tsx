import { useState } from "react";
import { AlchemicalItem, ElementType, RarityType } from "../types";
import { getRarityStyles, getElementIcon, getCategoryIcon } from "./ItemCard";
import { Search, Filter, Backpack, Sparkles, AlertCircle } from "lucide-react";

interface InventoryBagProps {
  items: AlchemicalItem[];
  onAddToForge: (item: AlchemicalItem, slot: "left" | "right") => void;
  leftSlotItem: AlchemicalItem | null;
  rightSlotItem: AlchemicalItem | null;
}

export default function InventoryBag({
  items,
  onAddToForge,
  leftSlotItem,
  rightSlotItem,
}: InventoryBagProps) {
  const [search, setSearch] = useState("");
  const [rarityFilter, setRarityFilter] = useState<string>("All");
  const [elementFilter, setElementFilter] = useState<string>("All");
  const [selectedItem, setSelectedItem] = useState<AlchemicalItem | null>(items[0] || null);

  // If selected item is no longer in inventory list, reset it
  const currentSelected = items.find((i) => i.id === selectedItem?.id) || items[0] || null;

  // Filter items
  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(search.toLowerCase()) ||
                          item.description.toLowerCase().includes(search.toLowerCase());
    const matchesRarity = rarityFilter === "All" || item.rarity === rarityFilter;
    const matchesElement = elementFilter === "All" || item.element === elementFilter;
    return matchesSearch && matchesRarity && matchesElement;
  });

  const rarities: RarityType[] = ["Common", "Rare", "Epic", "Legendary"];
  const elements: ElementType[] = [
    "Fire",
    "Water",
    "Earth",
    "Air",
    "Cosmic",
    "Chaos",
    "Aether",
    "Tech",
    "Nature",
    "Shadow",
    "Divine",
    "Junk",
  ];

  const handleGridItemClick = (item: AlchemicalItem) => {
    setSelectedItem(item);
  };

  const isAlreadyInForge = (itemId: string) => {
    return leftSlotItem?.id === itemId || rightSlotItem?.id === itemId;
  };

  return (
    <div className="bg-zinc-950/80 border border-zinc-800 rounded-2xl p-6 shadow-2xl flex flex-col lg:flex-row gap-6" id="inventory-bag">
      {/* Grid List side */}
      <div className="flex-grow flex flex-col gap-4 lg:w-3/5">
        {/* Header toolbar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 justify-between">
          <div className="flex items-center gap-2" id="bag-title-container">
            <Backpack className="w-5 h-5 text-amber-500" />
            <h2 className="font-serif text-xl font-bold text-zinc-100 tracking-wide">
              Alchemy Bag ({items.length})
            </h2>
          </div>

          <div className="relative w-full sm:w-64" id="search-input-container">
            <Search className="w-4 h-4 text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              id="bag-search-field"
              type="text"
              placeholder="Search items..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-amber-500/50 rounded-lg py-2 pl-9 pr-4 text-sm text-zinc-200 placeholder-zinc-500 outline-none focus:ring-1 focus:ring-amber-500/30 transition-all"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2 items-center bg-zinc-900/30 border border-zinc-900/60 rounded-xl p-3" id="bag-filters-container">
          <div className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono pr-2 border-r border-zinc-800/80">
            <Filter className="w-3 h-3" />
            <span>Filters:</span>
          </div>

          {/* Rarity select */}
          <select
            id="rarity-filter-dropdown"
            value={rarityFilter}
            onChange={(e) => setRarityFilter(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-zinc-300 pointer font-mono focus:border-amber-500/50 outline-none"
          >
            <option value="All">All Rarities</option>
            {rarities.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>

          {/* Element select */}
          <select
            id="element-filter-dropdown"
            value={elementFilter}
            onChange={(e) => setElementFilter(e.target.value)}
            className="bg-zinc-900 border border-zinc-800 rounded px-2 py-1 text-xs text-zinc-300 pointer font-mono focus:border-amber-500/50 outline-none"
          >
            <option value="All">All Elements</option>
            {elements.map((el) => (
              <option key={el} value={el}>
                {el}
              </option>
            ))}
          </select>

          {(rarityFilter !== "All" || elementFilter !== "All" || search !== "") && (
            <button
              id="clear-filters-btn"
              onClick={() => {
                setRarityFilter("All");
                setElementFilter("All");
                setSearch("");
              }}
              className="text-[11px] text-amber-500 font-mono hover:underline ml-auto"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* RPG Grid list */}
        <div
          id="bag-grid-display"
          className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 max-h-[300px] lg:max-h-[380px] overflow-y-auto p-1.5 bg-zinc-900/40 border border-zinc-900 rounded-xl custom-scrollbar"
        >
          {filteredItems.map((item) => {
            const rStyles = getRarityStyles(item.rarity);
            const isSelected = currentSelected?.id === item.id;
            const inForge = isAlreadyInForge(item.id);

            return (
              <button
                key={item.id}
                id={`grid-item-${item.id}`}
                onClick={() => handleGridItemClick(item)}
                className={`relative aspect-square rounded-lg border flex flex-col items-center justify-center p-2 transition-all group ${
                  isSelected
                    ? `${rStyles.glowingBorder} ring-1 ring-amber-500 scale-95 z-10`
                    : "border-zinc-800 hover:border-zinc-600 bg-zinc-950/60 hover:scale-[1.03]"
                } ${inForge ? "opacity-40" : ""}`}
                title={item.name}
              >
                {/* Element icon top-left */}
                <div className="absolute top-1 left-1 opacity-70 group-hover:scale-110 transition-transform">
                  {getElementIcon(item.element)}
                </div>

                {/* Cat icon bottom-right */}
                <div className="absolute bottom-1 right-1 opacity-70">
                  {getCategoryIcon(item.category)}
                </div>

                {/* Name abbreviation */}
                <span className="text-[10px] font-sans font-semibold text-center text-zinc-300 truncate w-full px-1 mt-2 mb-1">
                  {item.name.replace("The ", "").split(" ")[0]}
                </span>

                {/* Locked active overlay banner */}
                {inForge && (
                  <span className="absolute inset-0 bg-amber-500/10 flex items-center justify-center text-[10px] text-amber-400 font-bold font-mono uppercase rounded-lg">
                    Loaded
                  </span>
                )}

                {/* Dynamic rarity glow dot */}
                <span
                  className={`absolute top-1 right-1 w-1.5 h-1.5 rounded-full ${
                    item.rarity === "Legendary"
                      ? "bg-amber-400"
                      : item.rarity === "Epic"
                      ? "bg-purple-400"
                      : item.rarity === "Rare"
                      ? "bg-sky-450 text-sky-400"
                      : "bg-zinc-400"
                  }`}
                />
              </button>
            );
          })}

          {filteredItems.length === 0 && (
            <div className="col-span-full py-12 flex flex-col items-center justify-center text-center text-zinc-500">
              <AlertCircle className="w-8 h-8 mb-2 text-zinc-600" />
              <p className="text-sm font-sans">No alchemical ingredients found in this tier.</p>
              <p className="text-xs font-sans mt-0.5">Try altering your filters or transmuting new curios.</p>
            </div>
          )}
        </div>
      </div>

      {/* Inspect Side Drawer */}
      <div className="lg:w-2/5 border-t lg:border-t-0 lg:border-l border-zinc-800/80 pt-6 lg:pt-0 lg:pl-6 flex flex-col justify-between" id="bag-inspect-drawer">
        {currentSelected ? (
          <div className="flex flex-col h-full justify-between gap-4">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-zinc-500 font-mono uppercase tracking-wider mb-2" id="inspector-heading-tab">
                <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
                <span>Alchemical Inspector</span>
              </div>

              {/* Miniature card style */}
              <div className="bg-zinc-900/50 border border-zinc-900 rounded-xl p-4 flex flex-col gap-2.5">
                <div className="flex justify-between items-center">
                  <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded border ${getRarityStyles(currentSelected.rarity).badge}`}>
                    {currentSelected.rarity}
                  </span>
                  <span className="text-xs text-zinc-400 font-mono flex items-center gap-1">
                    {getElementIcon(currentSelected.element)}
                    {currentSelected.element}
                  </span>
                </div>

                <h3 className="font-serif text-base font-bold text-zinc-200">
                  {currentSelected.name}
                </h3>

                <p className="text-xs font-sans text-zinc-400 italic">
                  "{currentSelected.description}"
                </p>

                <div className="border-t border-zinc-805/30 pt-2 flex items-center justify-between mt-1">
                  <span className="text-xs font-mono text-amber-500">
                    BONUS:
                  </span>
                  <span className="text-xs font-mono text-zinc-300">
                    {currentSelected.bonusEffect}
                  </span>
                </div>
              </div>
            </div>

            {/* Load Actions */}
            <div className="flex flex-col gap-2 mt-4">
              <span className="text-[11px] text-zinc-500 font-mono text-center mb-1">
                Equip ingredient into Alchemical Forge slots:
              </span>
              <div className="grid grid-cols-2 gap-2" id="forge-equip-buttons">
                <button
                  id={`equip-left-${currentSelected.id}`}
                  onClick={() => onAddToForge(currentSelected, "left")}
                  disabled={isAlreadyInForge(currentSelected.id)}
                  className={`py-2 px-3 rounded-lg text-xs font-mono font-bold transition-all ${
                    leftSlotItem?.id === currentSelected.id
                      ? "bg-zinc-900 text-zinc-500 border border-transparent cursor-not-allowed"
                      : "bg-amber-600 hover:bg-amber-500 text-amber-950 shadow-lg shadow-amber-950/20 active:scale-95 duration-100"
                  }`}
                >
                  {leftSlotItem?.id === currentSelected.id ? "⬅ Equipped Left" : "⬅ Forge Slot L"}
                </button>
                <button
                  id={`equip-right-${currentSelected.id}`}
                  onClick={() => onAddToForge(currentSelected, "right")}
                  disabled={isAlreadyInForge(currentSelected.id)}
                  className={`py-2 px-3 rounded-lg text-xs font-mono font-bold transition-all ${
                    rightSlotItem?.id === currentSelected.id
                      ? "bg-zinc-900 text-zinc-500 border border-transparent cursor-not-allowed"
                      : "bg-amber-600 hover:bg-amber-500 text-amber-950 shadow-lg shadow-amber-950/20 active:scale-95 duration-100"
                  }`}
                >
                  {rightSlotItem?.id === currentSelected.id ? "Equipped Right ➡" : "Forge Slot R ➡"}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-center text-zinc-600 py-12">
            <Backpack className="w-10 h-10 mb-2 opacity-30" />
            <p className="text-sm font-sans">Select an item from the grid to inspect details and assign to the hearth slots.</p>
          </div>
        )}
      </div>
    </div>
  );
}
