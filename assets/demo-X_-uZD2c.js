var e=`import UnderlineToBackground from "./fancy-underline-to-background";

export default function Demo() {
  return (
    <div className="max-w-[300px] text-xl text-primary">
      Weekly goodies delivered straight to your inbox —{" "}
      <UnderlineToBackground targetTextColor="var(--primary-foreground)" className="cursor-pointer">
        subscribe
      </UnderlineToBackground>
    </div>
  );
}
`;export{e as default};