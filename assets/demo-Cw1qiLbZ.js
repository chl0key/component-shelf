var e=`import ScrambleHover from "./fancy-scramble-hover";

const MODELS = ["Llama 3.1 405B Instruct", "Gemma 2 27B", "Mistral 7B Instruct", "Qwen 2.5 72B Instruct", "DBRX Instruct"];

export default function Demo() {
  return (
    <div className="flex flex-col items-end gap-0.5 text-sm text-foreground">
      {MODELS.map((m) => (
        <ScrambleHover key={m} text={m} scrambleSpeed={50} maxIterations={8} useOriginalCharsOnly className="cursor-pointer" />
      ))}
    </div>
  );
}
`;export{e as default};