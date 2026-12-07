var e=`import LetterSwapPingPong from "./fancy-letter-swap-pingpong-anim";

export default function Demo() {
  return (
    <div className="flex flex-col gap-1 text-2xl text-primary">
      <LetterSwapPingPong label="More text?" staggerFrom="center" reverse={false} className="font-bold" />
      <LetterSwapPingPong label="oh, seriously?!" staggerFrom="last" />
    </div>
  );
}
`;export{e as default};