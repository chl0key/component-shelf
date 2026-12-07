var e=`import AISources, { type AISource } from "./smooth-ai-sources";

const Mark = ({ letter, color }: { letter: string; color: string }) => (
  <span className="grid size-full place-items-center text-[11px] font-semibold text-white" style={{ background: color }}>
    {letter}
  </span>
);

const SOURCES: AISource[] = [
  { favicon: <Mark color="#7c3aed" letter="D" />, id: "1", snippet: "Tokens shipped as one package, versioned with the product.", title: "Scaling a design system to 100 engineers", url: "https://example.com/design-system" },
  { favicon: <Mark color="#ea580c" letter="M" />, id: "2", snippet: "One motion spec across iOS, Android and web.", title: "Rebuilding a design language", url: "https://example.com/design-language" },
  { favicon: <Mark color="#16a34a" letter="F" />, id: "3", snippet: "Every animation budgeted against a 60fps frame.", title: "Animation performance budgets", url: "https://example.com/animation" },
  { favicon: <Mark color="#0284c7" letter="L" />, id: "4", title: "Thinking about interface latency", url: "https://example.com/latency" },
];

export default function Demo() {
  return (
    <div className="smooth-scope w-[340px]">
      <AISources sources={SOURCES} />
    </div>
  );
}
`;export{e as default};