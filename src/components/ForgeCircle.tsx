import React, { useState } from "react";
import { AlchemicalItem } from "../types";
import { getElementIcon, getRarityStyles } from "./ItemCard";
import { Sparkles, Trash2, Plus, X, Flame, Wand2, RefreshCw } from "lucide-react";

interface ForgeCircleProps {
  leftItem: AlchemicalItem | null;
  rightItem: AlchemicalItem | null;
  onRemoveItem: (slot: "left" | "right") => void;
  onIgnite: () => void;
  isFusing: boolean;
  onSummonCustom: (name: string, slot: "left" | "right") => void;
}

export default function ForgeCircle({
  leftItem,
  rightItem,
  onRemoveItem,
  onIgnite,
  isFusing,
  onSummonCustom,
}: ForgeCircleProps) {
  const [customInput, setCustomInput] = useState("");
  const [summonErrors, setSummonErrors] = useState("");

  const handleSummon = (e: React.FormEvent) => {
    e.preventDefault();
    setSummonErrors("");
    const trimmed = customInput.trim();
    if (!trimmed) {
      setSummonErrors("Speak the name of the object to materialize it.");
      return;
    }
    if (trimmed.length > 30) {
      setSummonErrors("The spell is too unstable. Keep objects under 30 letters.");
      return;
    }

    // Determine which slot is free. If both are filled, warn the player.
    if (!leftItem) {
      onSummonCustom(trimmed, "left");
      setCustomInput("");
    } else if (!rightItem) {
      onSummonCustom(trimmed, "right");
      setCustomInput("");
    } else {
      setSummonErrors("All hearth pedestals are occupied! Remove an item first.");
    }
  };

  const isReadyToFuse = leftItem !== null && rightItem !== null && !isFusing;

  return (
    <div
      className="relative flex flex-col justify-center items-center bg-gradient-to-br from-amber-950/20 via-zinc-950/90 to-purple-950/20 border border-amber-500/20 rounded-[32px] p-6 md:p-8 shadow-[0_0_80px_rgba(0,0,0,0.6)] overflow-hidden min-h-[460px] backdrop-blur-md"
      id="transmutation-hearth"
    >
      {/* Mystical Runic Spell Circle in background */}
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex items-center justify-center opacity-[0.03] select-none pointer-events-none">
        <svg
          className="w-80 h-80 md:w-96 md:h-96 text-amber-500 rune-rotate"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          viewBox="0 0 200 200"
        >
          <circle cx="100" cy="100" r="90" strokeDasharray="5,5" />
          <circle cx="100" cy="100" r="75" />
          <polygon points="100,25 165,138 35,138" />
          <polygon points="100,175 165,62 35,62" />
          <text x="100" y="45" textAnchor="middle" fontSize="6" fill="currentColor">
            TRANS-MUTATIO
          </text>
          <text x="100" y="165" textAnchor="middle" fontSize="6" fill="currentColor">
            COSMO-FORGE
          </text>
        </svg>
      </div>

      {/* Decorative Forge Top Badges */}
      <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full text-[11px] font-mono text-amber-500 font-bold mb-6 z-10 animate-pulse">
        <Flame className="w-3.5 h-3.5" />
        <span>REACTION CHAMBER ACTIVE</span>
      </div>

      {/* Hearth Grid containing active slots and spark core */}
      <div className="relative flex flex-col sm:flex-row items-center justify-center gap-8 md:gap-14 w-full mb-8 z-10">
        
        {/* Left Pedestal Slot */}
        <div className="flex flex-col items-center">
          <div className="text-zinc-500 text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            Hearth Left
          </div>
          {leftItem ? (
            <div
              id="hearth-left-loaded"
              className={`relative w-36 h-36 border-2 rounded-2xl flex flex-col items-center justify-center p-3 text-center transition-all bg-zinc-950/95 duration-300 forge-pulse ${
                getRarityStyles(leftItem.rarity).glowingBorder
              }`}
            >
              <button
                id="remove-left-btn"
                onClick={() => onRemoveItem("left")}
                className="absolute -top-1.5 -right-1.5 bg-red-950/90 hover:bg-red-900 border border-red-500/30 text-red-400 p-1 rounded-full hover:scale-110 active:scale-95 transition-all shadow-md"
                title="Dismount material"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="scale-125 mb-1.5">{getElementIcon(leftItem.element)}</div>

              <span className="text-[10px] uppercase font-mono tracking-widest font-extrabold opacity-60 text-zinc-400 mb-1">
                {leftItem.category}
              </span>

              <h4 className="font-serif text-xs font-bold leading-tight text-zinc-150 line-clamp-2 px-1">
                {leftItem.name}
              </h4>

              <span className={`text-[9px] font-mono font-bold block mt-1.5 opacity-80 ${getRarityStyles(leftItem.rarity).text}`}>
                {leftItem.rarity}
              </span>
            </div>
          ) : (
            <div
              id="hearth-left-empty"
              className="w-36 h-36 border-2 border-dashed border-zinc-800 rounded-2xl bg-zinc-950/20 flex flex-col items-center justify-center p-4 text-center cursor-help select-none hover:border-zinc-700 hover:bg-zinc-900/10 transition-all text-zinc-500 group"
              title="Equip an item by searching/clicking inside the bag below"
            >
              <Plus className="w-5 h-5 mb-2 opacity-40 group-hover:scale-110 group-hover:text-amber-500 transition-all" />
              <p className="text-[10px] font-sans leading-snug">
                Equip First Material
              </p>
            </div>
          )}
        </div>

        {/* Central Alchemy Core Spark */}
        <div className="flex flex-col items-center justify-center select-none">
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all duration-500 ${
              isReadyToFuse
                ? "bg-amber-500/20 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.5)] scale-110"
                : isFusing
                ? "bg-red-500/10 border-red-500/20 animate-spin"
                : "bg-zinc-900/30 border-zinc-800"
            }`}
          >
            {isReadyToFuse ? (
              <Flame className="w-6 h-6 text-amber-500 animate-pulse" />
            ) : isFusing ? (
              <RefreshCw className="w-5 h-5 text-red-500 animate-spin" />
            ) : (
              <Sparkles className="w-5 h-5 text-zinc-700" />
            )}
          </div>
        </div>

        {/* Right Pedestal Slot */}
        <div className="flex flex-col items-center">
          <div className="text-zinc-500 text-[10px] font-mono font-bold uppercase tracking-wider mb-2">
            Hearth Right
          </div>
          {rightItem ? (
            <div
              id="hearth-right-loaded"
              className={`relative w-36 h-36 border-2 rounded-2xl flex flex-col items-center justify-center p-3 text-center transition-all bg-zinc-950/95 duration-300 forge-pulse ${
                getRarityStyles(rightItem.rarity).glowingBorder
              }`}
            >
              <button
                id="remove-right-btn"
                onClick={() => onRemoveItem("right")}
                className="absolute -top-1.5 -right-1.5 bg-red-950/90 hover:bg-red-900 border border-red-500/30 text-red-400 p-1 rounded-full hover:scale-110 active:scale-95 transition-all shadow-md"
                title="Dismount material"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="scale-125 mb-1.5">{getElementIcon(rightItem.element)}</div>

              <span className="text-[10px] uppercase font-mono tracking-widest font-extrabold opacity-60 text-zinc-400 mb-1">
                {rightItem.category}
              </span>

              <h4 className="font-serif text-xs font-bold leading-tight text-zinc-150 line-clamp-2 px-1">
                {rightItem.name}
              </h4>

              <span className={`text-[9px] font-mono font-bold block mt-1.5 opacity-80 ${getRarityStyles(rightItem.rarity).text}`}>
                {rightItem.rarity}
              </span>
            </div>
          ) : (
            <div
              id="hearth-right-empty"
              className="w-36 h-36 border-2 border-dashed border-zinc-800 rounded-2xl bg-zinc-950/20 flex flex-col items-center justify-center p-4 text-center cursor-help select-none hover:border-zinc-700 hover:bg-zinc-900/10 transition-all text-zinc-500 group"
              title="Equip an item by searching/clicking inside the bag below"
            >
              <Plus className="w-5 h-5 mb-2 opacity-40 group-hover:scale-110 group-hover:text-amber-500 transition-all" />
              <p className="text-[10px] font-sans leading-snug">
                Equip Second Material
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Action Fire button */}
      <div className="flex flex-col items-center justify-center w-full z-10 max-w-[280px]">
        <button
          id="btn-ignite-alchemy"
          disabled={!isReadyToFuse}
          onClick={onIgnite}
          className={`w-full py-3.5 px-6 rounded-full font-serif text-base font-black uppercase tracking-wider flex items-center justify-center gap-2.5 transition-all duration-300 select-none shadow-2xl border-t ${
            isReadyToFuse
              ? "bg-amber-600 shadow-[0_0_40px_rgba(217,119,6,0.5)] border-4 border-amber-400 text-amber-950 scale-105 hover:scale-110 font-bold active:scale-95 hover:brightness-115"
              : "bg-zinc-900/60 border border-zinc-800 text-zinc-650 text-zinc-500 cursor-not-allowed"
          }`}
        >
          <Flame className={`w-5 h-5 ${isReadyToFuse ? "animate-bounce" : ""}`} />
          <span>FUSE RECIPE!</span>
        </button>
      </div>

      {/* Summoning Custom Objects portal */}
      <div className="mt-8 border-t border-zinc-900/80 pt-6 w-full max-w-sm z-10 flex flex-col items-center">
        <h4 className="text-xs text-zinc-400 font-mono flex items-center gap-1 mb-2 select-none uppercase tracking-wide">
          <Wand2 className="w-3.5 h-3.5 text-amber-500" />
          <span>Summoning Portal: Custom Item</span>
        </h4>
        <form onSubmit={handleSummon} className="flex gap-2 w-full" id="summon-form">
          <input
            id="summon-input-field"
            type="text"
            max={30}
            placeholder="Type any random object... (e.g. Toilet paper)"
            value={customInput}
            onChange={(e) => {
              setCustomInput(e.target.value);
              setSummonErrors("");
            }}
            disabled={isFusing}
            className="flex-grow bg-zinc-950 border border-zinc-800 focus:border-amber-500/40 rounded-lg px-3 py-1.5 text-xs text-zinc-200 outline-none"
          />
          <button
            id="summon-submit-btn"
            type="submit"
            disabled={isFusing}
            className="bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 hover:border-zinc-700 text-zinc-300 py-1.5 px-3 rounded-lg text-xs font-mono transition-colors active:scale-95 shrink-0"
          >
            Summon
          </button>
        </form>
        {summonErrors && (
          <span id="summon-error-alert" className="text-[10px] font-mono text-red-500/95 text-center mt-1.5 block max-w-[260px]">
            {summonErrors}
          </span>
        )}
      </div>
    </div>
  );
}
