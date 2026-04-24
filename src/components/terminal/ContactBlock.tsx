"use client";

import React from "react";
import { Mail, Phone, Copy, Check } from "lucide-react";
import { useState } from "react";

interface Props {
  profile: {
    prompt: string;
    email: string;
    phone: string;
    name: string;
  };
}

const ContactBlock = ({ profile }: Props) => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch (_) {
      // ignore
    }
  };

  return (
    <section className="mt-16 md:mt-20">
      <div className="font-mono text-[15px] md:text-base flex items-baseline gap-2">
        <span className="text-emerald-400/90">{profile.prompt}</span>
        <span className="text-neutral-100">./send-message.sh</span>
      </div>
      <div className="mt-5 pl-0 md:pl-6 border-l border-neutral-800/60">
        <div className="border border-neutral-800/80 rounded-lg bg-neutral-950/40 p-5 max-w-lg">
          <div className="text-xs uppercase tracking-widest text-neutral-500">direct channels</div>
          <div className="mt-3 space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-cyan-400" />
              <a href={`mailto:${profile.email}`} className="text-neutral-200 font-mono break-all hover:text-cyan-300 transition-colors">
                {profile.email}
              </a>
              <button
                onClick={copyEmail}
                className="ml-auto text-neutral-500 hover:text-cyan-300 transition-colors"
                aria-label="copy email"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-cyan-400" />
              <span className="text-neutral-200 font-mono">{profile.phone}</span>
            </div>
          </div>
          <div className="mt-5 text-[11px] text-neutral-600 font-mono leading-relaxed">
            {`// status: open to cloud / devops / sre roles`}
            <br />
            {`// response time: < 24h`}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactBlock;
