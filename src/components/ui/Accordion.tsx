"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpen?: string;
}

export default function Accordion({ items, defaultOpen }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpen || null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="space-y-0 border border-white/10 rounded-2xl overflow-hidden divide-y divide-white/10">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id} className="bg-black/40 backdrop-blur-sm">
            {/* Header */}
            <button onClick={() => toggleItem(item.id)} className="w-full px-6 py-5 flex items-center justify-between gap-4 hover:bg-white/5 transition-colors duration-200 text-left">
              <h3 className="text-lg font-semibold text-white leading-tight">{item.question}</h3>
              <div className="flex-shrink-0">{isOpen ? <Minus className="size-6 text-white/60 transition-colors duration-200" /> : <Plus className="size-6 text-white/60 transition-colors duration-200" />}</div>
            </button>

            {/* Content */}
            <AnimatePresence>
              {isOpen && (
                <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.3, ease: "easeInOut" }} className="overflow-hidden">
                  <div className="px-6 py-4 text-white/70 leading-relaxed border-t border-white/5">{item.answer}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
