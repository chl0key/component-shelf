var e=`import LetterSwapForward from "./fancy-letter-swap-forward-anim";

export default function Demo() {
  return (
    <div className="flex flex-col gap-1 text-2xl text-primary">
      <LetterSwapForward label="Hover me chief!" reverse className="italic" />
      <LetterSwapForward label="{awesome}" reverse={false} className="font-bold" />
      <LetterSwapForward label="Good day!" staggerFrom="center" />
    </div>
  );
}
`;export{e as default};