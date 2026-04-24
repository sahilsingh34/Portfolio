"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import type { CommandData } from "@/lib/mock";

interface Props {
  activeIndex: number;
  total: number;
  commands: CommandData[];
}

const TerminalHUD = ({ activeIndex, total, commands }: Props) => {
  const progress = ((activeIndex + 1) / total) * 100;
  return (
    <>
      {/* Side navigation */}
      <aside className="hidden lg:flex fixed left-10 top-1/2 -translate-y-1/2 z-30 flex-col gap-2 pointer-events-none">
        {commands.map((c, i) => {
          const isActive = i === activeIndex;
          const isPast = i < activeIndex;
          return (
            <div
              key={c.id}
              className={`flex items-center gap-2 text-[10px] tracking-wide font-mono transition-all duration-300 ${
                isActive ? "text-cyan-300" : isPast ? "text-neutral-500" : "text-neutral-700"
              }`}
            >
              <span
                className={`inline-block h-px transition-all duration-300 ${
                  isActive ? "w-10 bg-cyan-400" : isPast ? "w-5 bg-neutral-600" : "w-3 bg-neutral-800"
                }`}
              />
              <span className="uppercase">{c.id}</span>
            </div>
          );
        })}
      </aside>

      {/* Bottom progress bar */}
      <div className="fixed bottom-3 md:bottom-6 left-3 md:left-6 right-3 md:right-6 z-30 pointer-events-none">
        <div className="h-9 rounded-b-xl border border-neutral-800/80 border-t-0 bg-neutral-950/80 backdrop-blur-sm flex items-center gap-3 px-4 text-[10px] md:text-xs text-neutral-500">
          <span className="text-cyan-400">▶</span>
          <span className="hidden sm:inline text-neutral-400">running:</span>
          <span className="truncate text-neutral-200">{commands[activeIndex]?.cmd}</span>
          <div className="ml-auto flex items-center gap-3 w-1/2 max-w-xs">
            <div className="flex-1 h-1 bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-cyan-300 transition-[width] duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="tabular-nums text-neutral-400">{Math.round(progress)}%</span>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      {activeIndex === 0 && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-30 text-neutral-500 text-xs flex flex-col items-center gap-1 animate-pulse pointer-events-none">
          <span>scroll to execute</span>
          <ChevronDown className="w-4 h-4" />
        </div>
      )}
    </>
  );
};

export default TerminalHUD;
