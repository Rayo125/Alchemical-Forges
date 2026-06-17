import { Achievement } from "../types";
import {
  Sparkles,
  BookOpen,
  Gift,
  Leaf,
  Compass,
  Cpu,
  BookmarkCheck,
  ShieldAlert,
  Award,
} from "lucide-react";

interface AchievementsPanelProps {
  achievements: Achievement[];
}

export function getAchievementIcon(iconName: string, unlocked: boolean) {
  const cn = `w-6 h-6 ${unlocked ? "text-amber-400 drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" : "text-zinc-600"}`;
  switch (iconName) {
    case "Sparkles":
      return <Sparkles className={cn} />;
    case "BookOpen":
      return <BookOpen className={cn} />;
    case "Gift":
      return <Gift className={cn} />;
    case "Leaf":
      return <Leaf className={cn} />;
    case "Compass":
      return <Compass className={cn} />;
    case "Cpu":
      return <Cpu className={cn} />;
    default:
      return <Award className={cn} />;
  }
}

export default function AchievementsPanel({ achievements }: AchievementsPanelProps) {
  const unlockedCount = achievements.filter((a) => a.unlocked).length;
  const progressPercent = Math.round((unlockedCount / achievements.length) * 100) || 0;

  return (
    <div className="bg-zinc-950/80 border border-zinc-805 rounded-2xl p-6 shadow-2xl" id="achievements-panel">
      {/* Header with Progress Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-zinc-900 pb-5">
        <div id="achievement-heading">
          <div className="flex items-center gap-2">
            <BookmarkCheck className="w-5 h-5 text-amber-500 animate-pulse" />
            <h2 className="font-serif text-xl font-bold text-zinc-100 tracking-wide">
              Vault of Achievements
            </h2>
          </div>
          <p className="text-xs text-zinc-400 font-sans mt-0.5">
            Your journey toward alchemical mastery, etched in runic metal.
          </p>
        </div>

        {/* Milestone gauge */}
        <div className="flex items-center gap-4 bg-zinc-900/40 border border-zinc-900 p-3 rounded-xl min-w-[200px]" id="achievement-progress-gauge">
          <div className="flex-grow">
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-zinc-400">Completion</span>
              <span className="text-amber-500 font-bold">{unlockedCount} / {achievements.length}</span>
            </div>
            <div className="w-full bg-zinc-950 rounded-full h-2 overflow-hidden border border-zinc-800/80">
              <div
                className="bg-amber-500 h-full rounded-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
          <div className="text-2xl font-serif font-black text-amber-500 bg-amber-500/10 w-11 h-11 rounded-lg flex items-center justify-center border border-amber-500/20 shadow-inner">
            {progressPercent}%
          </div>
        </div>
      </div>

      {/* Grid of accomplishments */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="achievements-gallery">
        {achievements.map((ach) => (
          <div
            key={ach.id}
            id={`ach-tile-${ach.id}`}
            className={`relative rounded-xl border p-4 flex gap-4 transition-all duration-300 ${
              ach.unlocked
                ? "bg-gradient-to-br from-zinc-900 to-zinc-950 border-amber-500/40 shadow-lg shadow-amber-950/10 hover:border-amber-500/60"
                : "bg-zinc-950 border-zinc-900 opacity-60 hover:opacity-75"
            }`}
          >
            {/* Round Medallion Icon Block */}
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center border-t select-none flex-shrink-0 ${
                ach.unlocked
                  ? "bg-amber-950/40 border-amber-500/30"
                  : "bg-zinc-900 border-zinc-800"
              }`}
            >
              {getAchievementIcon(ach.iconName, ach.unlocked)}
            </div>

            {/* Achievement text detailed info */}
            <div className="flex-grow min-w-0">
              <div className="flex items-center justify-between mb-0.5">
                <h4
                  className={`font-serif text-sm font-bold truncate ${
                    ach.unlocked ? "text-amber-400" : "text-zinc-450 text-zinc-400"
                  }`}
                >
                  {ach.title}
                </h4>
                {ach.unlocked && (
                  <span className="text-[9px] uppercase font-mono font-bold text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                    Unlocked
                  </span>
                )}
              </div>
              <p className="text-xs text-zinc-400 font-sans leading-relaxed">
                {ach.description}
              </p>
              {ach.unlocked && ach.flavorText && (
                <p className="text-[10px] text-zinc-500 mt-2 italic font-sans leading-tight border-t border-zinc-900 pt-1.5">
                  "{ach.flavorText}"
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
