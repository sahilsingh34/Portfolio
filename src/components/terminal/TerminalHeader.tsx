"use client";

import React from "react";
import { Terminal as TerminalIcon, Cpu, Wifi, Circle } from "lucide-react";

const formatUptime = (s: number) => {
  const h = String(Math.floor(s / 3600)).padStart(2, "0");
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const sec = String(s % 60).padStart(2, "0");
  return `${h}:${m}:${sec}`;
};

interface Props {
  prompt: string;
  uptime: number;
  activeIndex: number;
  total: number;
}

const TerminalHeader = ({ prompt, uptime, activeIndex, total }: Props) => {
  return (
    <div className="pointer-events-auto">
      <div className="flex items-center justify-between px-4 md:px-6 h-10 md:h-11 border-b border-neutral-800/80 bg-neutral-950/70">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-400 transition-colors" />
            <span className="w-3 h-3 rounded-full bg-amber-400/80 hover:bg-amber-300 transition-colors" />
            <span className="w-3 h-3 rounded-full bg-emerald-500/80 hover:bg-emerald-400 transition-colors" />
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-neutral-400">
            <TerminalIcon className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-neutral-300">{prompt}</span>
            <span className="text-neutral-500">— zsh — 120×40</span>
          </div>
        </div>
        <div className="flex items-center gap-3 text-[10px] md:text-xs text-neutral-500">
          <div className="hidden md:flex items-center gap-1.5">
            <Cpu className="w-3 h-3" /> <span>cpu 12%</span>
          </div>
          <div className="hidden md:flex items-center gap-1.5">
            <Wifi className="w-3 h-3" /> <span>online</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Circle className="w-2 h-2 fill-emerald-400 text-emerald-400" />
            <span className="tabular-nums">uptime {formatUptime(uptime)}</span>
          </div>
          <div className="hidden sm:block text-neutral-600">|</div>
          <div className="tabular-nums">
            <span className="text-cyan-400">{String(activeIndex + 1).padStart(2, "0")}</span>
            <span className="text-neutral-600">/</span>
            <span>{String(total).padStart(2, "0")}</span>
          </div>
        </div>
      </div>
      <div className="px-4 md:px-6 h-7 border-b border-neutral-900 bg-neutral-950/40 flex items-center gap-4 text-[10px] md:text-[11px] text-neutral-500">
        <span className="text-neutral-400">~/portfolio</span>
        <span className="text-neutral-700">•</span>
        <span>main</span>
        <span className="text-neutral-700">•</span>
        <span className="text-emerald-400/80">clean</span>
      </div>
    </div>
  );
};

export default TerminalHeader;
