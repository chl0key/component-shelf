var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/app-download-stack.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import AppDownloadStack, {
  type AppData,
} from "./smooth-app-download-stack";
import { appIconById } from "../smooth-lib/smoothui-data/app-icons";
import { useEffect, useState } from "react";

// TODO: this demo was marked as not working before the icons were swapped. The
// icons render and nothing throws, but the download interaction is unverified.

// A creative-work starter set, so the stack reads as a considered bundle rather
// than four unrelated apps.
const demoApps: AppData[] = [
  "final-cut-pro-create-video",
  "logic-pro-make-music",
  "pixelmator-pro-edit-images",
  "motion-animate-effects",
  "compressor-encode-media",
]
  .map((id, index) => {
    const app = appIconById(id);
    return app
      ? { icon: \`\${app.src}?tr=w-128\`, id: index + 1, name: app.name }
      : null;
  })
  .filter((app): app is AppData => app !== null);

const AppDownloadStackDemo = () => {
  const [selected, setSelected] = useState<number[]>([]);
  const [expanded, setExpanded] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <>
      {notification ? (
        <div className="absolute top-4 right-4 z-50 rounded-lg border bg-background px-4 py-2 text-sm shadow-lg">
          {notification}
        </div>
      ) : null}
      <AppDownloadStack
        apps={demoApps}
        isExpanded={expanded}
        onChange={setSelected}
        onDownload={(selectedApps) =>
          setNotification(\`Download apps: \${selectedApps.join(", ")}\`)
        }
        onExpandChange={setExpanded}
        selectedApps={selected}
        title="Starter Mac"
      />
    </>
  );
};

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <AppDownloadStackDemo />
    </div>
  );
}
`;export{e as default};