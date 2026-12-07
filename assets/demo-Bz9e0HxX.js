var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/sections/NewComponentsShowcase.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: based on the upstream demo; imports point at files on this shelf, default-exported for the gallery.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import React, { useState } from 'react';
import { RotateCw, Check } from 'lucide-react';
import { AIAgentActivity, type AgentActivityItemData } from "./easy-ai-agent-activity";

// =============================================================================
// 4. AI AGENT ACTIVITY LIVE SHOWCASE
// =============================================================================

const INITIAL_ACTIVITIES: AgentActivityItemData[] = [
  {
    id: 'act-1',
    type: 'thinking',
    title: 'Analyze request',
    description: 'Resolve intent, dependencies, and token references.',
    status: 'success',
    duration: '42ms',
    details: {
      input: { query: 'Build a minimal agent activity timeline' },
      output: { status: 'Verified', steps: 5 },
    },
  },
  {
    id: 'act-2',
    type: 'searching',
    title: 'Search tokens',
    description: 'Resolve design tokens for border, surface, and motion.',
    status: 'success',
    duration: '94ms',
    details: {
      input: 'border, surface, radius, typography',
      output: { font: 'Geist', spacing: 'spacious' },
    },
  },
  {
    id: 'act-3',
    type: 'database_query',
    title: 'Check registry',
    description: 'Verify component schema against local catalog.',
    status: 'success',
    duration: '142ms',
    details: {
      input: { table: 'components', id: 'ai-agent-activity' },
      output: { collision: false, status: 'Ready' },
    },
  },
  {
    id: 'act-4',
    type: 'code_execution',
    title: 'Type check',
    description: 'Validate TypeScript types and strict null checks.',
    status: 'success',
    duration: '310ms',
    details: {
      codeSnippet: \`export interface AgentActivityItemData {
  id: string;
  title: string;
  status: 'pending' | 'running' | 'success';
  duration?: string;
}\`,
      language: 'typescript',
      output: { errors: 0, warnings: 0 },
    },
  },
  {
    id: 'act-5',
    type: 'tool_execution',
    title: 'Generate output',
    description: 'Format output and render interactive view.',
    status: 'running',
    duration: 'Active',
  },
];

const AIAgentActivityLiveShowcase: React.FC = () => {
  const [activities, setActivities] = useState<AgentActivityItemData[]>(INITIAL_ACTIVITIES);
  const [isRunning, setIsRunning] = useState(true);

  const handleRestart = () => {
    setIsRunning(true);
    setActivities(
      INITIAL_ACTIVITIES.map((a, i) => ({
        ...a,
        status: i === 0 ? 'running' : 'pending',
      }))
    );

    let step = 0;
    const timer = setInterval(() => {
      step++;
      if (step <= INITIAL_ACTIVITIES.length) {
        setActivities((prev) =>
          prev.map((item, idx) => {
            if (idx < step - 1) return { ...item, status: 'success' };
            if (idx === step - 1) return { ...item, status: 'running' };
            return { ...item, status: 'pending' };
          })
        );
      } else {
        setActivities((prev) =>
          prev.map((item) => ({ ...item, status: 'success' }))
        );
        setIsRunning(false);
        clearInterval(timer);
      }
    }, 900);
  };

  return (
    <div
      style={{ fontFamily: "var(--font-sans, 'Geist', sans-serif)" }}
      className="w-full max-w-2xl mx-auto space-y-4 sm:space-y-6 py-2 sm:py-6 font-sans"
    >
      {/* Control Bar */}
      <div className="flex items-center justify-between px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-border/60 bg-card/40 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-muted-foreground font-normal">Status:</span>
          {isRunning ? (
            <span className="flex items-center gap-1.5 text-foreground font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Running trace
            </span>
          ) : (
            <span className="text-muted-foreground font-normal">
              Completed
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={handleRestart}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border/70 hover:bg-foreground text-foreground text-xs font-medium transition-colors cursor-pointer"
        >
          <RotateCw className="w-3 h-3" />
          <span>Restart</span>
        </button>
      </div>

      {/* Agent Activity Component */}
      <AIAgentActivity
        activities={activities}
        isRunning={isRunning}
        defaultExpandedIds={['act-1', 'act-4']}
      />
    </div>
  );
};

export default AIAgentActivityLiveShowcase;
`;export{e as default};