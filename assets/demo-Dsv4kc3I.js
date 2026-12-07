var e=`import { useEffect, useState } from "react";
import TextMorph from "./smooth-text-morph";

const WORDS = ["Queued", "Building", "Deploying", "Deployed"];

export default function Demo() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % WORDS.length), 1200);
    return () => window.clearTimeout(timer);
  }, [index]);
  return (
    <div className="smooth-scope grid place-items-center">
      <TextMorph as="p" className="text-5xl font-semibold tracking-tight text-foreground" text={WORDS[index]} />
    </div>
  );
}
`;export{e as default};