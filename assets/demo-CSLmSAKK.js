var e=`import { useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import AIResponse from "./smooth-ai-response";

const TEXT =
  "Transformers scale well with data and compute [1], though attention is quadratic in sequence length [2]. In practice the context window is the first thing to budget for.";
const CITATIONS = [
  { id: "1", index: 1, title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762" },
  { id: "2", index: 2, title: "Efficient Transformers: A Survey", url: "https://arxiv.org/abs/2009.06732" },
];

export default function Demo() {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState("");
  const [run, setRun] = useState(0);
  useEffect(() => {
    if (reduceMotion) {
      setText(TEXT);
      return;
    }
    setText("");
    const words = TEXT.split(" ");
    let index = 0;
    const timer = setInterval(() => {
      index += 1;
      setText(words.slice(0, index).join(" "));
      if (index >= words.length) clearInterval(timer);
    }, 55);
    return () => clearInterval(timer);
  }, [reduceMotion, run]);
  const streaming = text.split(" ").length < TEXT.split(" ").length;
  return (
    <div className="smooth-scope flex w-[340px] flex-col items-start gap-3">
      <AIResponse citations={CITATIONS} isStreaming={streaming} text={text} />
      <button
        className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted"
        onClick={() => setRun((value) => value + 1)}
        type="button"
      >
        Replay stream
      </button>
    </div>
  );
}
`;export{e as default};