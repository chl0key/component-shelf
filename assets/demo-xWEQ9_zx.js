var e=`import AICitation from "./smooth-ai-citation";

const Mark = ({ letter, color }: { letter: string; color: string }) => (
  <span className="grid size-full place-items-center text-[10px] font-semibold text-white" style={{ background: color }}>
    {letter}
  </span>
);

export default function Demo() {
  return (
    <div className="smooth-scope w-[340px] pt-16">
      <p className="text-sm leading-loose text-foreground">
        Teams that budget every animation against a frame report fewer regressions
        <AICitation
          description="Every animation is measured against a 60fps frame budget before it ships."
          favicon={<Mark color="#16a34a" letter="F" />}
          label={1}
          title="Frame budgets in practice"
          url="https://example.com/frame-budgets"
        />
        , and one motion spec keeps platforms consistent
        <AICitation
          description="A single motion specification drives iOS, Android and web from one source."
          favicon={<Mark color="#ea580c" letter="M" />}
          label={2}
          title="One motion spec for every platform"
          url="https://example.com/motion-spec"
        />
        .
      </p>
    </div>
  );
}
`;export{e as default};