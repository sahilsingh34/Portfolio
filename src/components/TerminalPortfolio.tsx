"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile, commands } from "@/lib/mock";
import TerminalHeader from "./terminal/TerminalHeader";
import TerminalScene from "./terminal/TerminalScene";
import TerminalHUD from "./terminal/TerminalHUD";
import ContactBlock from "./terminal/ContactBlock";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TerminalPortfolio = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [uptime, setUptime] = useState(0);

  // Uptime ticker
  useEffect(() => {
    const t = setInterval(() => setUptime((u) => u + 1), 1000);
    return () => clearInterval(t);
  }, []);

  // ScrollTrigger scenes
  useEffect(() => {
    const ctx = gsap.context(() => {
      const scenes = gsap.utils.toArray<HTMLElement>(".terminal-scene");
      scenes.forEach((scene, i) => {
        ScrollTrigger.create({
          trigger: scene,
          start: "top center+=120",
          end: "bottom center",
          onToggle: (self) => {
            if (self.isActive) setActiveIndex(i);
          },
        });
        gsap.fromTo(
          scene,
          { opacity: 0.15, y: 24 },
          {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            scrollTrigger: {
              trigger: scene,
              start: "top 85%",
              end: "top 55%",
              scrub: 0.6,
            },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen bg-[#0a0a0b] text-neutral-200 crt-scanlines crt-vignette grain"
    >
      {/* Fixed terminal chrome */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        <div className="absolute inset-3 md:inset-6 rounded-xl border border-neutral-800/80 shadow-[0_0_60px_rgba(34,211,238,0.06)_inset] bg-[#0a0a0b]/60 backdrop-blur-[1px]">
          <TerminalHeader
            prompt={profile.prompt}
            uptime={uptime}
            activeIndex={activeIndex}
            total={commands.length}
          />
        </div>
      </div>

      {/* HUD overlays */}
      <TerminalHUD activeIndex={activeIndex} total={commands.length} commands={commands} />

      {/* Main content */}
      <div className="relative z-20 pt-28 md:pt-32 pb-40 px-6 md:px-16 lg:px-24 max-w-5xl mx-auto">
        <IntroBanner />
        {commands.map((c, i) => (
          <TerminalScene key={c.id} index={i} command={c} prompt={profile.prompt} />
        ))}
        <ContactBlock profile={profile} />
        <footer className="mt-24 text-xs text-neutral-500 border-t border-neutral-800/70 pt-6 flex flex-col md:flex-row gap-2 md:items-center md:justify-between">
          <div>
            <span className="text-neutral-600">{"//"}</span> session closed · rendered by gsap/ScrollTrigger
          </div>
          <div className="text-neutral-600">
            © {new Date().getFullYear()} {profile.name} · built with next.js + tailwind
          </div>
        </footer>
      </div>
    </div>
  );
};

const IntroBanner = () => {
  return (
    <div className="mb-10 select-none">
      <pre className="text-[10px] sm:text-xs md:text-sm leading-tight text-cyan-300/70 glow-soft whitespace-pre overflow-x-auto">
{String.raw` ____        _     _ _    ____ _                 _
/ ___|  __ _| |__ (_) | / ___| | ___  _   _  __| |
\___ \ / _` + "`" + ` | '_ \| | | | |   | |/ _ \| | | |/ _` + "`" + ` |
 ___) | (_| | | | | | | | |___| | (_) | |_| | (_| |
|____/ \__,_|_| |_|_|_|  \____|_|\___/ \__,_|\__,_|`}
      </pre>
      <div className="mt-3 text-[11px] md:text-xs text-neutral-500">
        <span className="text-cyan-400">tip</span> — scroll to execute commands. each scroll step prints system output.
      </div>
    </div>
  );
};

export default TerminalPortfolio;
