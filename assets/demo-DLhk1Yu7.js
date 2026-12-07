var e=`import CSSBox from "./fancy-css-box";

const Face = ({ lines, className = "" }: { lines: string[]; className?: string }) => (
  <div className={\`flex h-full w-full select-none flex-col justify-end border border-border bg-card p-2 font-bold tracking-wider text-primary \${className}\`}>
    {lines.map((l) => (
      <div key={l}>{l}</div>
    ))}
  </div>
);

export default function Demo() {
  return (
    <div className="grid h-[200px] w-[360px] place-items-center">
      <CSSBox
        width={120}
        height={120}
        depth={120}
        perspective={600}
        stiffness={100}
        damping={30}
        className="text-sm"
        faces={{
          front: <Face lines={["DRAG", "ME", "AROUND"]} className="items-end text-right" />,
          back: <Face lines={["MAKE", "THINGS"]} />,
          right: <Face lines={["YOU WISH", "EXISTED"]} />,
          left: <Face lines={["BREAK", "THINGS"]} className="items-end" />,
          top: <Face lines={["JUST", "DO IT"]} className="items-end text-right" />,
          bottom: <Face lines={["MOVE", "FAST"]} />,
        }}
      />
    </div>
  );
}
`;export{e as default};