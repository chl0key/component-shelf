var e=`import VerticalCutReveal from "./fancy-vertical-cut-reveal";

export default function Demo() {
  return (
    <div className="text-2xl tracking-wide text-foreground">
      <VerticalCutReveal splitBy="words" staggerDuration={0.1} staggerFrom="first" reverse transition={{ type: "spring", stiffness: 250, damping: 30 }}>
        {"super cool & awesome example text"}
      </VerticalCutReveal>
    </div>
  );
}
`;export{e as default};