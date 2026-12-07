var e=`"use client";
// From RareUI (https://github.com/Codewithswappy/rareui/blob/main/components/rareui/AnimatedTab/AnimatedTab.tsx), MIT. Copyright (c) 2025 Swapnil Kalambe (RareUI).
// Adapted for Chloe's component shelf: framer-motion to motion/react, black/white/zinc swapped for shelf tokens, layoutIds scoped per instance with useId.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import React, { useId, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export interface Tab {
  id: string;
  label: string;
}

interface AnimatedTabsProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const AnimatedTabs: React.FC<AnimatedTabsProps> = ({ tabs, activeTab, onChange, className }) => {
  const [hoveredTab, setHoveredTab] = useState<string | null>(null);
  const uid = useId();

  return (
    <div
      className={cn(
        "flex flex-row flex-nowrap items-center justify-center gap-1 rounded-full p-1 sm:gap-0 sm:p-1.5",
        "bg-background/60", // glass effect
        "border border-border",
        "backdrop-blur-xl",
        "shadow-2xl",
        "max-w-full",
        className
      )}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        const isHovered = hoveredTab === tab.id;

        return (
          <motion.button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            onMouseEnter={() => setHoveredTab(tab.id)}
            onMouseLeave={() => setHoveredTab(null)}
            whileTap={{ scale: 0.95 }}
            className={cn(
              "relative z-10 cursor-pointer rounded-full px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors duration-200 outline-none sm:px-4 sm:py-2.5 sm:text-sm",
              isActive ? "text-background" : "text-muted-foreground hover:text-foreground"
            )}
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            {/* Active pill with "transferring" shadow */}
            {isActive && (
              <motion.div
                layoutId={\`\${uid}-active-pill\`}
                className="absolute inset-0 z-[-1] rounded-full bg-foreground shadow-xl"
                transition={{ type: "spring", stiffness: 320, damping: 32, mass: 0.9 }}
              />
            )}

            {/* Hover background - subtle highlight */}
            {isHovered && !isActive && (
              <motion.div
                layoutId={\`\${uid}-hover-pill\`}
                className="absolute inset-0 z-[-1] rounded-full bg-foreground/5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
              />
            )}

            <span className="relative z-10">{tab.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
};

export default AnimatedTabs;
`;export{e as default};