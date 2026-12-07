var e=`import RandomLetterSwapForward from "./fancy-random-letter-swap-forward-anim";

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-1 text-3xl text-red-500">
      <RandomLetterSwapForward label="Right here!" reverse />
      <RandomLetterSwapForward label="Right now!" reverse={false} className="font-bold italic" />
    </div>
  );
}
`;export{e as default};