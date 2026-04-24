"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SceneRenderer from "./SceneRenderer";
import type { CommandData } from "@/lib/mock";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface Props {
  command: CommandData;
  index: number;
  prompt: string;
}

const TerminalScene = ({ command, index, prompt }: Props) => {
  const sceneRef = useRef<HTMLElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);
  const [typed, setTyped] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const el = sceneRef.current;
    if (!el) return;

    const fullCmd = command.cmd;
    const state = { chars: 0 };

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: el,
        start: "top 75%",
        end: "top 35%",
        scrub: 0.8,
        onEnter: () => setIsTyping(true),
        onLeaveBack: () => {
          setIsTyping(false);
          setDone(false);
          setTyped("");
        },
      },
    });

    tl.to(state, {
      chars: fullCmd.length,
      duration: 1,
      ease: "none",
      onUpdate: () => {
        const n = Math.floor(state.chars);
        setTyped(fullCmd.slice(0, n));
      },
      onComplete: () => setDone(true),
    });

    // Reveal output lines
    const lines = outputRef.current?.querySelectorAll("[data-line]") || [];
    if (lines.length) {
      gsap.fromTo(
        lines,
        { opacity: 0, x: -8 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 55%",
            end: "top 25%",
            scrub: 0.8,
          },
        }
      );
    }

    return () => {
      tl.scrollTrigger?.kill();
      tl.kill();
    };
  }, [command.cmd]);

  return (
    <section
      ref={sceneRef}
      id={command.id}
      className="terminal-scene min-h-[72vh] py-10 md:py-14 flex flex-col justify-start"
    >
      {/* Command line */}
      <div className="flex flex-wrap items-baseline gap-x-2 font-mono text-[15px] md:text-base">
        <span className="text-emerald-400/90 select-none">{prompt}</span>
        <span className="text-neutral-100">
          {typed}
          {isTyping && !done && <span className="cursor-blink" />}
          {done && <span className="cursor-static ml-1" />}
        </span>
        <span className="ml-auto text-[10px] md:text-xs text-neutral-600 tabular-nums">
          [{String(index + 1).padStart(2, "0")}]
        </span>
      </div>

      {/* Output */}
      <div ref={outputRef} className="mt-5 md:mt-6 pl-0 md:pl-6 border-l border-neutral-800/60">
        <SceneRenderer command={command} />
      </div>
    </section>
  );
};

export default TerminalScene;
