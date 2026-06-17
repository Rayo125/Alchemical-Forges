import React from "react";
import { AlchemicalItem, ElementType, RarityType } from "../types";
import {
  Flame,
  Droplets,
  Mountain,
  Wind,
  Sparkles,
  Shuffle,
  Cpu,
  Leaf,
  Moon,
  Sun,
  Trash2,
  Swords,
  ShieldAlert,
  Cookie,
  Crown,
  Key,
  Shield,
  HelpCircle,
  Clock,
} from "lucide-react";

// Get Element Icon
export function getElementIcon(element: ElementType) {
  switch (element) {
    case "Fire":
      return <Flame className="w-5 h-5 text-red-500 animate-pulse" id="elem-fire" />;
    case "Water":
      return <Droplets className="w-5 h-5 text-blue-400" id="elem-water" />;
    case "Earth":
      return <Mountain className="w-5 h-5 text-amber-700" id="elem-earth" />;
    case "Air":
      return <Wind className="w-5 h-5 text-sky-300 animate-bounce" id="elem-air" />;
    case "Cosmic":
      return <Sparkles className="w-5 h-5 text-indigo-400 animate-spin" id="elem-cosmic" />;
    case "Chaos":
      return <Shuffle className="w-5 h-5 text-fuchsia-500" id="elem-chaos" />;
    case "Aether":
      return <Sparkles className="w-5 h-5 text-violet-300 animate-pulse" id="elem-aether" />;
    case "Tech":
      return <Cpu className="w-5 h-5 text-teal-400" id="elem-tech" />;
    case "Nature":
      return <Leaf className="w-5 h-5 text-green-500" id="elem-nature" />;
    case "Shadow":
      return <Moon className="w-5 h-5 text-purple-600" id="elem-shadow" />;
    case "Divine":
      return <Sun className="w-5 h-5 text-yellow-400 animate-pulse" id="elem-divine" />;
    case "Junk":
      return <Trash2 className="w-5 h-5 text-slate-500" id="elem-junk" />;
    default:
      return <HelpCircle className="w-5 h-5 text-slate-400" id="elem-default" />;
  }
}

// Get Category Icon
export function getCategoryIcon(category: string) {
  switch (category) {
    case "Weapon":
      return <Swords className="w-4 h-4 text-rose-400" id="cat-weapon" />;
    case "Armor":
      return <Shield className="w-4 h-4 text-cyan-400" id="cat-armor" />;
    case "Consumable":
      return <Cookie className="w-4 h-4 text-amber-400" id="cat-consumable" />;
    case "Accessory":
      return <Crown className="w-4 h-4 text-yellow-400" id="cat-accessory" />;
    case "Key Item":
      return <Key className="w-4 h-4 text-emerald-400" id="cat-key" />;
    case "Artifact":
      return <ShieldAlert className="w-4 h-4 text-violet-400 animate-pulse" id="cat-artifact" />;
    default:
      return <HelpCircle className="w-4 h-4 text-slate-400" id="cat-default" />;
  }
}

// Get Rarity Styling
export function getRarityStyles(rarity: RarityType) {
  switch (rarity) {
    case "Legendary":
      return {
        bg: "bg-radial from-amber-950/90 to-zinc-950 border-amber-500 shadow-amber-500/30",
        badge: "bg-amber-500/15 text-amber-400 border-amber-500/30",
        text: "text-amber-400",
        glowingBorder: "border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.25)]",
        titleGlow: "text-amber-300 drop-shadow-[0_2px_8px_rgba(245,158,11,0.5)]",
      };
    case "Epic":
      return {
        bg: "bg-radial from-purple-950/90 to-zinc-950 border-purple-500 shadow-purple-500/30",
        badge: "bg-purple-500/15 text-purple-400 border-purple-500/30",
        text: "text-purple-400",
        glowingBorder: "border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.25)]",
        titleGlow: "text-purple-300 drop-shadow-[0_2px_8px_rgba(168,85,247,0.5)]",
      };
    case "Rare":
      return {
        bg: "bg-radial from-sky-950/90 to-zinc-950 border-sky-500 shadow-sky-500/30",
        badge: "bg-sky-500/15 text-sky-400 border-sky-500/30",
        text: "text-sky-400",
        glowingBorder: "border-sky-400 shadow-[0_0_15px_rgba(14,165,233,0.15)]",
        titleGlow: "text-sky-300 drop-shadow-[0_2px_5px_rgba(14,165,233,0.4)]",
      };
    case "Common":
    default:
      return {
        bg: "bg-radial from-zinc-900/90 to-zinc-950 border-slate-700 shadow-slate-900/30",
        badge: "bg-slate-500/10 text-slate-300 border-slate-700",
        text: "text-slate-200",
        glowingBorder: "border-slate-700 shadow-none",
        titleGlow: "text-zinc-200",
      };
  }
}

interface ItemCardProps {
  item: AlchemicalItem;
  className?: string;
  onSelect?: () => void;
  actionButton?: React.ReactNode;
}

export default function ItemCard({ item, className = "", onSelect, actionButton }: ItemCardProps) {
  const styles = getRarityStyles(item.rarity);

  return (
    <div
      id={`item-card-${item.id}`}
      onClick={onSelect}
      className={`relative rounded-xl border flex flex-col p-5 h-full ${styles.bg} ${styles.glowingBorder} transition-all duration-300 ${
        onSelect ? "cursor-pointer hover:scale-[1.02] hover:brightness-110 active:scale-95" : ""
      } ${className}`}
    >
      {/* Element Watermark symbol in background */}
      <div className="absolute right-3 top-3 opacity-15 pointer-events-none scale-[2]">
        {getElementIcon(item.element)}
      </div>

      {/* Rarity & Element Header */}
      <div className="flex justify-between items-center mb-4">
        <span
          id={`rarity-badge-${item.id}`}
          className={`text-[10px] uppercase tracking-wider px-2 py-0.5 rounded border font-semibold font-mono ${styles.badge}`}
        >
          {item.rarity}
        </span>
        <div className="flex items-center gap-1.5" id={`elem-badge-${item.id}`}>
          {getElementIcon(item.element)}
          <span className="text-xs text-zinc-400 font-mono font-medium">{item.element}</span>
        </div>
      </div>

      {/* Item Name */}
      <h3
        id={`item-title-${item.id}`}
        className={`font-serif text-lg font-bold leading-snug tracking-wide mb-2 ${styles.titleGlow}`}
      >
        {item.name}
      </h3>

      {/* Item Description (2-sentence RPG flavor) */}
      <p id={`item-desc-${item.id}`} className="text-sm font-sans text-zinc-300 leading-relaxed italic mb-4 flex-grow">
        "{item.description}"
      </p>

      {/* Stats and Properties Footer */}
      <div className="border-t border-zinc-800/80 pt-3 flex flex-col gap-2 mt-auto">
        <div className="flex items-center justify-between text-xs">
          <div className="flex items-center gap-1.5 text-zinc-400" id={`cat-group-${item.id}`}>
            {getCategoryIcon(item.category)}
            <span className="font-sans font-medium">{item.category}</span>
          </div>
          {item.fusedAt && (
            <div className="flex items-center gap-1 text-[10px] text-zinc-500 font-mono">
              <Clock className="w-3 h-3" />
              <span>{new Date(item.fusedAt).toLocaleDateString()}</span>
            </div>
          )}
        </div>

        {/* Bonus stats / effect */}
        <div
          id={`bonus-effect-${item.id}`}
          className="bg-zinc-950/70 border border-zinc-900 rounded-md p-2 flex items-center gap-2"
        >
          <span className="text-amber-500/90 text-xs font-mono font-bold">BONUS:</span>
          <span className="text-[11px] font-mono font-medium text-zinc-300 flex-grow leading-tight truncate">
            {item.bonusEffect}
          </span>
        </div>
      </div>

      {/* Optional Custom Action Button overlay */}
      {actionButton && <div className="mt-4 pt-1">{actionButton}</div>}
    </div>
  );
}
