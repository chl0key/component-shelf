var e=`import NumberTicker from "./fancy-basic-number-ticker";

export default function Demo() {
  return (
    <div className="flex font-mono text-6xl text-primary tabular-nums">
      <NumberTicker from={0} target={100} autoStart transition={{ duration: 3.5, type: "tween", ease: "easeInOut" }} />%
    </div>
  );
}
`;export{e as default};