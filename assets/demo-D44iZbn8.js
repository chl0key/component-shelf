var e=`import AnimatedGradient from "./fancy-animated-gradient-with-svg";

export default function Demo() {
  return (
    <div className="relative h-[180px] w-[320px] overflow-hidden rounded-2xl bg-[#ff592f] p-5">
      <span className="pointer-events-none absolute inset-0">
        <AnimatedGradient colors={["#FF0000", "#FF4500", "#FF9900"]} speed={10} blur="medium" />
      </span>
      <div className="relative flex h-full flex-col justify-between text-white">
        <div>
          <p className="font-semibold">Animated Bento</p>
          <p className="text-sm text-white/80">#001</p>
        </div>
        <p className="text-sm">Only SVG circles and blur.</p>
      </div>
    </div>
  );
}
`;export{e as default};