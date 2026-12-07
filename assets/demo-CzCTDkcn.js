var e=`import RandomLetterSwapPingPong from "./fancy-random-letter-swap-pingpong-anim";

export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-1 text-3xl text-red-500">
      <RandomLetterSwapPingPong label="Right here!" />
      <RandomLetterSwapPingPong label="Right now!" reverse={false} className="font-bold" />
    </div>
  );
}
`;export{e as default};