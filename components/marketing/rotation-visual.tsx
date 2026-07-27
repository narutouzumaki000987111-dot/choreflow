"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const rotation = [
  { name: "Priya", color: "#2563EB", chore: "Wash dishes", room: "Kitchen" },
  { name: "Tom", color: "#10B981", chore: "Take out bins", room: "Garbage" },
  { name: "Aisha", color: "#7C3AED", chore: "Vacuum living room", room: "Living Room" },
  { name: "Marco", color: "#F59E0B", chore: "Clean bathroom", room: "Bathroom" },
];

export function RotationVisual() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % rotation.length), 2200);
    return () => clearInterval(id);
  }, []);

  const current = rotation[index];
  const next = rotation[(index + 1) % rotation.length];

  return (
    <div className="relative w-full max-w-md mx-auto">
      <div className="rounded-[28px] border border-border bg-surface card-shadow-lift p-6">
        <div className="flex items-center justify-between mb-5">
          <span className="text-sm font-medium text-muted">Today · rotating fairly</span>
          <Badge tone="success">Auto-assigned</Badge>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.name}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-4 rounded-2xl bg-[color-mix(in_srgb,var(--primary)_6%,transparent)] p-4 mb-4"
          >
            <Avatar name={current.name} color={current.color} size={48} />
            <div>
              <p className="font-semibold">{current.chore}</p>
              <p className="text-sm text-muted">{current.room} · assigned to {current.name}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-2 text-sm text-muted">
          <span>Up next:</span>
          <Avatar name={next.name} color={next.color} size={22} />
          <span>{next.name}</span>
        </div>

        <div className="mt-5 flex -space-x-2">
          {rotation.map((m, i) => (
            <div key={m.name} className={i === index ? "ring-2 ring-primary rounded-full" : ""}>
              <Avatar name={m.name} color={m.color} size={32} />
            </div>
          ))}
        </div>
      </div>

      <motion.div
        className="absolute -z-10 -top-8 -right-8 h-40 w-40 rounded-full opacity-30 blur-3xl"
        style={{ background: "linear-gradient(135deg, var(--primary), var(--accent))" }}
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
    </div>
  );
}
