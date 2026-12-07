var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/favicon-search.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { FaviconSearchResult } from "./smooth-favicon-search";
import FaviconSearch from "./smooth-favicon-search";
import { useEffect, useState } from "react";

const SEARCH_DELAY_MS = 300;

const ALL_RESULTS: FaviconSearchResult[] = [
  {
    description: "The React framework for the web",
    id: "nextjs",
    title: "Next.js",
    url: "https://nextjs.org",
  },
  {
    description: "A utility-first CSS framework",
    id: "tailwind",
    title: "Tailwind CSS",
    url: "https://tailwindcss.com",
  },
  {
    description: "A production-ready motion library for React",
    id: "motion",
    title: "Motion",
    url: "https://motion.dev",
  },
  {
    description: "Beautifully designed components built with Radix UI",
    id: "shadcn",
    title: "shadcn/ui",
    url: "https://ui.shadcn.com",
  },
  {
    description: "Beautiful & consistent icon toolkit",
    id: "lucide",
    title: "Lucide Icons",
    url: "https://lucide.dev",
  },
];

function FaviconSearchDemo() {
  const [value, setValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<FaviconSearchResult[]>(ALL_RESULTS);

  useEffect(() => {
    if (!value) {
      setResults(ALL_RESULTS);
      setLoading(false);
      return;
    }

    setLoading(true);
    const timeout = window.setTimeout(() => {
      const query = value.toLowerCase();
      setResults(
        ALL_RESULTS.filter(
          (result) =>
            result.title.toLowerCase().includes(query) ||
            result.description?.toLowerCase().includes(query)
        )
      );
      setLoading(false);
    }, SEARCH_DELAY_MS);

    return () => window.clearTimeout(timeout);
  }, [value]);

  return (
    <div className="mx-auto w-full max-w-md px-4 py-8">
      <FaviconSearch
        loading={loading}
        onValueChange={setValue}
        results={results}
        showShortcut
        value={value}
      />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <FaviconSearchDemo />
    </div>
  );
}
`;export{e as default};