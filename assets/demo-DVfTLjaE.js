var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/combobox.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { ComboboxOption } from "./smooth-combobox";
import Combobox from "./smooth-combobox";
import { useState } from "react";

const frameworks: ComboboxOption[] = [
  { label: "Next.js", value: "nextjs" },
  { label: "Remix", value: "remix" },
  { label: "Astro", value: "astro" },
  { label: "Nuxt", value: "nuxt" },
  { label: "SvelteKit", value: "sveltekit" },
  { label: "Gatsby", value: "gatsby" },
  { label: "SolidStart", value: "solidstart" },
  { label: "Angular", value: "angular" },
];

const allLanguages: ComboboxOption[] = [
  { label: "TypeScript", value: "typescript" },
  { label: "JavaScript", value: "javascript" },
  { label: "Python", value: "python" },
  { label: "Rust", value: "rust" },
  { label: "Go", value: "go" },
  { label: "Swift", value: "swift" },
  { label: "Kotlin", value: "kotlin" },
  { label: "Ruby", value: "ruby" },
  { label: "Java", value: "java" },
  { label: "C#", value: "csharp" },
];

const simulateSearch = (query: string): Promise<ComboboxOption[]> =>
  new Promise((resolve) => {
    setTimeout(() => {
      const filtered = allLanguages.filter((lang) =>
        lang.label.toLowerCase().includes(query.toLowerCase())
      );
      resolve(filtered);
    }, 600);
  });

const BasicDemo = () => {
  const [framework, setFramework] = useState("");

  return (
    <div className="flex w-full max-w-sm items-center justify-center p-8">
      <Combobox
        aria-label="Framework"
        onValueChange={setFramework}
        options={frameworks}
        placeholder="Select a framework…"
        searchPlaceholder="Search…"
        value={framework}
      />
    </div>
  );
};

const AsyncDemo = () => {
  const [language, setLanguage] = useState("");

  return (
    <div className="flex w-full max-w-sm items-center justify-center p-8">
      <Combobox
        aria-label="Language"
        emptyText="No languages found."
        onSearch={simulateSearch}
        onValueChange={setLanguage}
        placeholder="Search languages…"
        searchDebounce={200}
        searchPlaceholder="Type to search…"
        value={language}
      />
    </div>
  );
};

const DisabledDemo = () => (
  <div className="flex w-full max-w-sm items-center justify-center p-8">
    <Combobox
      aria-label="Unavailable"
      disabled
      options={frameworks}
      placeholder="Not available"
    />
  </div>
);

export const demoScenes = {
  Async: AsyncDemo,
  Disabled: DisabledDemo,
  Features: BasicDemo,
};

function ComboboxDemo() {
  return <BasicDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ComboboxDemo />
    </div>
  );
}
`;export{e as default};