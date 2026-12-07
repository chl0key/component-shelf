var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/alert.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { Alert, AlertTitle, AlertDescription } from "./easy-alert";

export const AlertDemo: React.FC = () => {
  const [alerts, setAlerts] = useState({
    success: true,
    warning: true,
    danger: true,
  });

  const resetAll = () => setAlerts({ success: true, warning: true, danger: true });

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-4 w-full max-w-xl">
      <div className="w-full space-y-3">
        {alerts.success && (
          <Alert tone="success" dismissible onDismiss={() => setAlerts((a) => ({ ...a, success: false }))}>
            <AlertTitle>Operation successful</AlertTitle>
            <AlertDescription>Your components have been deployed cleanly to production.</AlertDescription>
          </Alert>
        )}

        {alerts.warning && (
          <Alert
            tone="warning"
            dismissible
            action={
              <button
                type="button"
                className="h-7 rounded-md border border-amber-300 dark:border-amber-600/40 px-2.5 text-xs font-medium text-amber-900 dark:text-amber-200 hover:bg-amber-100/50 dark:hover:bg-amber-500/10 cursor-pointer"
              >
                Review
              </button>
            }
            onDismiss={() => setAlerts((a) => ({ ...a, warning: false }))}
          >
            <AlertTitle>Subscription renewing soon</AlertTitle>
            <AlertDescription>Your team plan will automatically renew in 3 days.</AlertDescription>
          </Alert>
        )}

        {alerts.danger && (
          <Alert tone="danger" dismissible onDismiss={() => setAlerts((a) => ({ ...a, danger: false }))}>
            <AlertTitle>Payment failed</AlertTitle>
            <AlertDescription>Your card was declined. Content collapses smoothly when dismissed.</AlertDescription>
          </Alert>
        )}
      </div>

      {(!alerts.success || !alerts.warning || !alerts.danger) && (
        <button
          type="button"
          onClick={resetAll}
          className="h-8 px-4 rounded-lg bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-medium cursor-pointer transition hover:opacity-90"
        >
          Reset dismissed alerts
        </button>
      )}
    </div>
  );
};

export default AlertDemo;
`;export{e as default};