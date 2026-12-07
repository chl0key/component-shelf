var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/theme-toggle.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type { ThemeToggleValue } from "./smooth-theme-toggle";
import ThemeToggle, {
  type ThemeToggleVariant,
} from "./smooth-theme-toggle";
import { useState } from "react";

/**
 * One control, centred on the stage. Captions and "Appearance" chrome live in
 * the docs column — the panel only shows the thing being explained.
 */
const VariantScene = ({
  variant,
  showSystem = false,
}: {
  variant: ThemeToggleVariant;
  showSystem?: boolean;
}) => {
  const [theme, setTheme] = useState<ThemeToggleValue>("light");
  const binaryTheme: ThemeToggleValue = theme === "system" ? "light" : theme;

  return (
    <div className="flex items-center justify-center p-8">
      <ThemeToggle
        onThemeChange={setTheme}
        showSystem={showSystem}
        size="md"
        theme={showSystem ? theme : binaryTheme}
        variant={variant}
      />
    </div>
  );
};

const FeaturesDemo = () => <VariantScene variant="sun-moon" />;
const SunMoonDemo = () => <VariantScene variant="sun-moon" />;
const PillDemo = () => <VariantScene variant="pill" />;
const SwitchDemo = () => <VariantScene variant="switch" />;
const OrbDemo = () => <VariantScene variant="orb" />;
const BinaryDemo = () => <VariantScene showSystem={false} variant="pill" />;
const ThreeWayDemo = () => <VariantScene showSystem variant="switch" />;

export const demoScenes = {
  Binary: BinaryDemo,
  Features: FeaturesDemo,
  Orb: OrbDemo,
  Pill: PillDemo,
  "Sun Moon": SunMoonDemo,
  Switch: SwitchDemo,
  "Three-way": ThreeWayDemo,
};

function ThemeToggleDemo() {
  return <FeaturesDemo />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <ThemeToggleDemo />
    </div>
  );
}
`;export{e as default};