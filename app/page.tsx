"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

import { Calculator } from "@/components/calculator";

export default function Page() {
  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-zinc-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(124,58,237,0.35),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(14,165,233,0.25),transparent_40%),radial-gradient(circle_at_50%_100%,rgba(244,114,182,0.15),transparent_45%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:48px_48px]" />

      <main className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-10 px-4 py-16 sm:px-8 lg:px-12">
        <motion.header
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-center"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-violet-200 shadow-lg shadow-violet-500/10 backdrop-blur-md">
            <Sparkles className="size-3.5 text-amber-300" aria-hidden />
            Quick, precise math in the browser
          </div>
          <h1 className="bg-gradient-to-br from-white via-violet-100 to-cyan-200 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl">
            Aurora Calculator
          </h1>
          <p className="mt-4 text-pretty text-base text-zinc-400 sm:text-lg">
            A focused workspace for everyday arithmetic: chain operations,
            correct mistakes with backspace, and reset instantly when you need a
            clean slate.
          </p>
        </motion.header>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.08, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          <Calculator />
        </motion.div>

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="max-w-lg text-center text-xs text-zinc-500"
        >
          Built with Next.js, Tailwind CSS, shadcn-style primitives, Framer
          Motion, and Lucide icons—responsive from phones to desktops.
        </motion.footer>
      </main>
    </div>
  );
}
