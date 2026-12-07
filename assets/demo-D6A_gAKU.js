var e=`import WordMagnet from "./rare-word-magnet";

export default function Demo() {
  return (
    <div className="w-full max-w-[340px]">
      <WordMagnet
        text="Move your cursor through these words"
        radius={90}
        font={{ fontSize: "26px", fontWeight: 600, letterSpacing: "-0.03em", lineHeight: "1.2em" }}
      />
    </div>
  );
}
`;export{e as default};