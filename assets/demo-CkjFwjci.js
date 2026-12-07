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
import { RotateCw } from 'lucide-react';
import { cn } from "@/lib/utils";
import { AIResponse, AIResponseHeader, AIResponseContent, AIResponseSources, AIResponseToolsSummary, AIResponseActions, type AIResponseStatus } from "./easy-ai-response";
import { motionTransitions } from "./motion-tokens";
const SAMPLE_RESPONSE_MARKDOWN = \`# Component Analysis & Optimization

Based on the verified codebase audit, here is the recommended architecture for **EasyUI** motion integration:

> All spring transitions must be imported directly from the unified motion tokens file to maintain 60fps hardware acceleration and physical consistency.

### Implementation Example

\\\`\\\`\\\`typescript
import { motionTransitions } from "./motion-tokens";

const cardAnimation = {
  whileHover: { scale: 1.02, y: -2 },
  transition: motionTransitions.springSnappy,
};


const cardAnimation = {
  whileHover: { scale: 1.02, y: -2 },
  transition: motionTransitions.springSnappy,
};
\\\`\\\`\\\`

### Verification Checklist
- Respects \\\`prefers-reduced-motion\\\` media queries.
- Utilizes CSS variables for zero-flash dark and light theme switching.
- Standardized accessible focus-visible rings with 2px offset.

Feel free to request a custom benchmark or bundle size breakdown.\`;

const AIResponseLiveShowcase: React.FC = () => {
  const [status, setStatus] = useState<AIResponseStatus>('complete');
  const [modelName] = useState('Claude 3.7 Sonnet');
  const [content, setContent] = useState(SAMPLE_RESPONSE_MARKDOWN);
  const [showSources] = useState(true);

  const simulateStream = () => {
    setStatus('generating');
    setContent('');
    setTimeout(() => {
      setStatus('streaming');
      let currentLength = 0;
      const fullText = SAMPLE_RESPONSE_MARKDOWN;
      const interval = setInterval(() => {
        currentLength += 28;
        if (currentLength >= fullText.length) {
          setContent(fullText);
          setStatus('complete');
          clearInterval(interval);
        } else {
          setContent(fullText.slice(0, currentLength));
        }
      }, 50);
    }, 600);
  };

  const sampleSources = [
    {
      id: 1,
      title: 'EasyUI Motion System Documentation',
      url: 'https://github.com/Surajmaurya1/easyui',
      snippet: 'Specifications for springSnappy, springGentle, and hardware-accelerated physics.',
      sourceType: 'doc',
    },
    {
      id: 2,
      title: 'tokens.css — Color Token Architecture',
      url: 'https://github.com/Surajmaurya1/easyui',
      snippet: 'Theme-agnostic CSS variables: --bg, --surface, --border, --text-primary.',
      sourceType: 'github',
    },
    {
      id: 3,
      title: 'W3C Web Content Accessibility Guidelines (WCAG 2.2)',
      url: 'https://www.w3.org/WAI/standards-guidelines/wcag/',
      snippet: 'Focus visible criteria, color contrast ratios, and reduced motion guidance.',
      sourceType: 'web',
    },
  ];

  return (
    <div
      style={{ fontFamily: "var(--font-sans, 'Geist', sans-serif)" }}
      className="w-full max-w-2xl mx-auto flex flex-col gap-4 sm:gap-6 py-2 sm:py-6 font-sans"
    >
      {/* Interactive Control Deck */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3 px-3.5 sm:px-5 py-2.5 sm:py-3 rounded-xl border border-border/60 bg-card/40 text-xs font-sans">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-muted-foreground font-normal">State:</span>
          {(['complete', 'streaming', 'generating', 'error'] as AIResponseStatus[]).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                if (s === 'streaming') simulateStream();
                else {
                  setStatus(s);
                  if (s === 'complete') setContent(SAMPLE_RESPONSE_MARKDOWN);
                  if (s === 'error') setContent('Rate limit exceeded: Please wait 12s before re-requesting.');
                }
              }}
              className={cn(
                'px-2.5 py-1 rounded-md text-xs font-normal transition-colors cursor-pointer capitalize',
                status === s
                  ? 'bg-foreground text-background font-medium'
                  : 'text-muted-foreground hover:text-foreground hover:bg-foreground'
              )}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={simulateStream}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border/70 hover:bg-foreground text-foreground text-xs font-medium transition-colors cursor-pointer"
          >
            <RotateCw className="w-3 h-3" />
            <span>Simulate Stream</span>
          </button>
        </div>
      </div>

      {/* AI Response Card */}
      <AIResponse
        status={status}
        content={content}
        modelName={modelName}
        sources={showSources ? sampleSources : []}
        onRegenerate={simulateStream}
      >
        <AIResponseHeader modelBadge={modelName} timestamp="Just now" />
        <AIResponseToolsSummary
          toolCount={3}
          tools={[
            { name: 'read_codebase_tokens', duration: '42ms' },
            { name: 'verify_wcag_contrast', duration: '88ms' },
            { name: 'generate_motion_spec', duration: '120ms' },
          ]}
        />
        <AIResponseContent />
        {showSources && <AIResponseSources sources={sampleSources} defaultExpanded={true} />}
        <AIResponseActions />
      </AIResponse>
    </div>
  );
};

export default AIResponseLiveShowcase;
`;export{e as default};