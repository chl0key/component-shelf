var e=`import { useEffect, useState } from "react";
import ShaderTint, { type ShaderTintItem } from "./smooth-shader-tint";

const Mark = ({ letter }: { letter: string }) => (
  <span className="grid size-6 place-items-center rounded-md bg-foreground text-[11px] font-bold text-background">{letter}</span>
);

const ITEMS: ShaderTintItem[] = [
  { id: "sunset", label: "Sunset", mark: <Mark letter="S" />, palette: ["#ff7a59", "#ff4fa3", "#8b5cf6"] },
  { id: "ember", label: "Ember", mark: <Mark letter="E" />, palette: ["#ffb020", "#ff5a36", "#e0368a"] },
  { id: "tide", label: "Tide", mark: <Mark letter="T" />, palette: ["#335cff", "#3fb6ff", "#7c5cff"] },
  { id: "meadow", label: "Meadow", mark: <Mark letter="M" />, palette: ["#2fd5a0", "#9be15d", "#3aa0ff"] },
];

// The gallery's theme toggle sets data-theme on <html>; fall back to the system setting.
function useIsDark() {
  const read = () => {
    const theme = document.documentElement.getAttribute("data-theme");
    if (theme) return theme === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  };
  const [dark, setDark] = useState(read);
  useEffect(() => {
    const observer = new MutationObserver(() => setDark(read()));
    observer.observe(document.documentElement, { attributeFilter: ["data-theme"], attributes: true });
    return () => observer.disconnect();
  }, []);
  return dark;
}

export default function Demo() {
  const dark = useIsDark();
  return (
    <div className="smooth-scope grid min-h-56 place-items-center px-4">
      <ShaderTint dark={dark} items={ITEMS} />
    </div>
  );
}
`;export{e as default};