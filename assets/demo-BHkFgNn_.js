var e=`import TextHighlighter from "./fancy-text-highlighter";

export default function Demo() {
  return (
    <p className="max-w-[320px] text-base leading-relaxed text-foreground">
      The present-day designer has a host of types at hand.{" "}
      <TextHighlighter
        className="rounded-[0.3em] px-px"
        transition={{ type: "spring", duration: 1, delay: 0.4, bounce: 0 }}
        highlightColor="#F2AD91"
        useInViewOptions={{ once: true, initial: true, amount: 0.1 }}
      >
        Since Gutenberg first invented movable type
      </TextHighlighter>{" "}
      the number of faces has kept growing.
    </p>
  );
}
`;export{e as default};