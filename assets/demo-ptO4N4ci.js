var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/stepper.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { cn } from "@/lib/utils";
import { Stepper, StepPanels } from "./easy-stepper";

export const StepperDemo: React.FC = () => {
  const [step, setStep] = useState(0);
  const [orientation, setOrientation] = useState<'horizontal' | 'vertical'>('horizontal');

  const steps = [
    { title: 'Account', description: 'Personal info' },
    { title: 'Workspace', description: 'Name project' },
    { title: 'Invite', description: 'Add team' },
    { title: 'Launch', description: 'Done' },
  ];

  return (
    <div className="flex flex-col items-center justify-center gap-6 p-4 w-full max-w-xl">
      <div className="flex items-center gap-2 text-xs text-[var(--muted-foreground)]">
        <span>Orientation:</span>
        <button
          type="button"
          onClick={() => setOrientation('horizontal')}
          className={cn(
            'px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition',
            orientation === 'horizontal'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
              : 'border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
          )}
        >
          Horizontal
        </button>
        <button
          type="button"
          onClick={() => setOrientation('vertical')}
          className={cn(
            'px-2.5 py-1 rounded-md text-xs font-medium cursor-pointer transition',
            orientation === 'vertical'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
              : 'border border-[var(--border)] text-[var(--muted-foreground)] hover:text-[var(--foreground)]'
          )}
        >
          Vertical
        </button>
      </div>

      <div className="w-full rounded-2xl border border-[var(--border)] bg-[var(--background)] p-6 shadow-xs space-y-6">
        <Stepper
          steps={steps}
          current={step}
          onStepChange={setStep}
          orientation={orientation}
        />

        <div className="rounded-xl border border-[var(--border)] bg-neutral-50/50 dark:bg-neutral-900/50 p-6 min-h-[140px] flex items-center justify-center text-center">
          <StepPanels current={step} className="w-full">
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-[var(--foreground)]">Step 1: Your Account</h4>
              <p className="text-xs text-[var(--muted-foreground)]">Configure your profile details and preferences.</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-[var(--foreground)]">Step 2: Workspace Setup</h4>
              <p className="text-xs text-[var(--muted-foreground)]">Name your workspace and pick a region.</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-[var(--foreground)]">Step 3: Invite Team Members</h4>
              <p className="text-xs text-[var(--muted-foreground)]">Send email invitations to colleagues (optional).</p>
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">All Done!</h4>
              <p className="text-xs text-[var(--muted-foreground)]">Your workspace is ready to go.</p>
            </div>
          </StepPanels>
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            disabled={step === 0}
            onClick={() => setStep((s) => s - 1)}
            className="h-8 px-4 rounded-lg border border-[var(--border)] text-xs font-medium cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
          >
            Back
          </button>
          <button
            type="button"
            disabled={step === steps.length - 1}
            onClick={() => setStep((s) => s + 1)}
            className="h-8 px-4 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-medium cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition hover:opacity-90"
          >
            {step === steps.length - 2 ? 'Finish' : 'Next Step'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default StepperDemo;
`;export{e as default};