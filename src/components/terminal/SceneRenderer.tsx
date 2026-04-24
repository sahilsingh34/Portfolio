"use client";

import React from "react";
import {
  Cloud, Network, Code2, Globe2, Bot, CheckCircle2, ArrowRight,
  Package, Hammer, Container, Rocket, CloudUpload, Mail, Phone, MapPin,
} from "lucide-react";
import type { CommandData } from "@/lib/mock";

const skillIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "Cloud & DevOps": Cloud,
  Networking: Network,
  Programming: Code2,
  Web: Globe2,
  "AI Tools": Bot,
};

const pipelineIcons = [Code2, Hammer, Container, Rocket, CloudUpload];

const SceneRenderer = ({ command }: { command: CommandData }) => {
  switch (command.kind) {
    case "boot":
      return <BootOutput lines={command.output as string[]} />;
    case "identity":
      return <IdentityCard lines={command.output as string[]} />;
    case "list":
      return <ListOutput lines={command.output as string[]} />;
    case "skills":
      return <SkillsGrid data={command.output as Record<string, string[]>} />;
    case "projects-index":
      return <ProjectsIndex items={command.output as string[]} />;
    case "project":
      return <ProjectCard meta={command.meta!} output={command.output as string[]} />;
    case "pipeline":
      return <PipelineFlow steps={command.output as string[]} />;
    case "contact":
      return <ContactInline lines={command.output as string[]} />;
    case "exit":
      return <ExitOutput lines={command.output as string[]} />;
    default:
      return <ListOutput lines={command.output as string[]} />;
  }
};

const BootOutput = ({ lines }: { lines: string[] }) => (
  <div className="space-y-1.5 text-sm text-neutral-300">
    {lines.map((l, i) => (
      <div key={i} data-line className="flex items-center gap-3 font-mono">
        <span className="text-cyan-400 text-xs">[{String(i + 1).padStart(2, "0")}]</span>
        <span className="text-neutral-400">{l}</span>
        {l.includes("[OK]") ? null : i === lines.length - 1 ? (
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
        ) : null}
      </div>
    ))}
  </div>
);

const IdentityCard = ({ lines }: { lines: string[] }) => {
  const [name, title, location] = lines;
  return (
    <div className="grid md:grid-cols-[1fr_auto] gap-6 items-start">
      <div>
        <div data-line className="text-3xl md:text-5xl font-extrabold tracking-tight text-neutral-50 glow-soft">
          {name}
        </div>
        <div data-line className="mt-2 text-cyan-300/90 text-base md:text-lg">
          {title}
        </div>
        <div data-line className="mt-1 flex items-center gap-2 text-neutral-500 text-sm">
          <MapPin className="w-3.5 h-3.5" /> {location}
        </div>
      </div>
      <div data-line className="hidden md:block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/profile.jpg"
          alt="Sahil Singh"
          className="w-28 h-28 rounded-lg border-2 border-cyan-400/30 shadow-[0_0_20px_rgba(34,211,238,0.15)]"
          style={{ imageRendering: "pixelated" }}
        />
      </div>
    </div>
  );
};

const ListOutput = ({ lines }: { lines: string[] }) => (
  <ul className="space-y-2 text-sm md:text-[15px] text-neutral-300">
    {lines.map((l, i) => (
      <li key={i} data-line className="flex items-start gap-3">
        <span className="text-cyan-400 mt-1 text-xs">›</span>
        <span>{l}</span>
      </li>
    ))}
  </ul>
);

const SkillsGrid = ({ data }: { data: Record<string, string[]> }) => {
  const entries = Object.entries(data);
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      {entries.map(([cat, items]) => {
        const Icon = skillIcons[cat] || Code2;
        return (
          <div
            key={cat}
            data-line
            className="group border border-neutral-800/80 bg-neutral-950/40 rounded-md p-4 hover:border-cyan-500/40 hover:bg-neutral-900/60 transition-colors"
          >
            <div className="flex items-center gap-2 text-neutral-200">
              <Icon className="w-4 h-4 text-cyan-400" />
              <span className="text-sm font-semibold">{cat}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {items.map((item) => (
                <span
                  key={item}
                  className="text-[11px] font-mono px-2 py-1 rounded border border-neutral-800 text-neutral-400 group-hover:border-neutral-700 group-hover:text-neutral-200 transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const ProjectsIndex = ({ items }: { items: string[] }) => (
  <div className="font-mono text-sm">
    <div className="text-neutral-500 text-xs mb-2">total {items.length}</div>
    <div className="grid sm:grid-cols-3 gap-2">
      {items.map((name) => (
        <div
          key={name}
          data-line
          className="flex items-center gap-2 px-3 py-2 border border-neutral-800/80 rounded-md bg-neutral-950/40"
        >
          <Package className="w-3.5 h-3.5 text-cyan-400" />
          <span className="text-neutral-200">{name}</span>
          <span className="ml-auto text-[10px] text-neutral-600">dir</span>
        </div>
      ))}
    </div>
  </div>
);

const ProjectCard = ({ meta, output }: { meta: { name: string; stack: string[]; status: string }; output: string[] }) => (
  <div data-line className="border border-neutral-800/80 rounded-lg overflow-hidden">
    <div className="flex items-center gap-2 px-4 py-2 border-b border-neutral-800/80 bg-neutral-950/60">
      <span className="w-2 h-2 rounded-full bg-cyan-400" />
      <span className="text-sm font-semibold text-neutral-100">{meta.name}</span>
      <span className="ml-auto text-[10px] uppercase tracking-wider text-emerald-400/90 border border-emerald-400/30 px-2 py-0.5 rounded">
        {meta.status}
      </span>
    </div>
    <div className="p-4 md:p-5">
      <ul className="space-y-2 text-sm text-neutral-300">
        {output.map((l, i) => (
          <li key={i} data-line className="flex items-start gap-3">
            <ArrowRight className="w-3.5 h-3.5 text-cyan-400 mt-1" />
            <span>{l}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {meta.stack.map((s) => (
          <span
            key={s}
            className="text-[11px] font-mono px-2 py-1 rounded border border-neutral-800 text-neutral-400"
          >
            {s}
          </span>
        ))}
      </div>
    </div>
  </div>
);

const PipelineFlow = ({ steps }: { steps: string[] }) => (
  <div className="flex flex-wrap items-center gap-2 md:gap-3">
    {steps.map((s, i) => {
      const Icon = pipelineIcons[i % pipelineIcons.length];
      return (
        <React.Fragment key={s}>
          <div
            data-line
            className="flex items-center gap-2 px-3 py-2 border border-neutral-800/80 rounded-md bg-neutral-950/50 hover:border-cyan-500/40 transition-colors"
          >
            <Icon className="w-3.5 h-3.5 text-cyan-400" />
            <span className="text-sm font-mono text-neutral-200 lowercase">{s}</span>
          </div>
          {i < steps.length - 1 && (
            <ArrowRight data-line className="w-4 h-4 text-neutral-600" />
          )}
        </React.Fragment>
      );
    })}
  </div>
);

const ContactInline = ({ lines }: { lines: string[] }) => (
  <div className="space-y-2 text-sm text-neutral-300">
    {lines.map((l, i) => (
      <div key={i} data-line className="flex items-center gap-3">
        {l.toLowerCase().startsWith("email") ? (
          <Mail className="w-3.5 h-3.5 text-cyan-400" />
        ) : (
          <Phone className="w-3.5 h-3.5 text-cyan-400" />
        )}
        <span className="font-mono">{l}</span>
      </div>
    ))}
  </div>
);

const ExitOutput = ({ lines }: { lines: string[] }) => (
  <div className="py-6">
    <div data-line className="text-xl md:text-3xl font-semibold text-neutral-100 glow-soft">
      {lines[0]}
    </div>
    <div data-line className="mt-3 text-neutral-500 text-sm font-mono">
      connection to sahil@cloud closed.
    </div>
  </div>
);

export default SceneRenderer;
