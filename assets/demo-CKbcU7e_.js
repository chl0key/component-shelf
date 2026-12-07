var e=`import Typewriter from "./fancy-typewriter";

export default function Demo() {
  return (
    <div className="w-[320px] whitespace-pre-wrap text-2xl text-foreground">
      <span>{"We're born 🌞 to "}</span>
      <Typewriter
        text={["experience", "dance", "love", "be alive", "create things"]}
        speed={70}
        className="text-yellow-500"
        waitTime={1500}
        deleteSpeed={40}
        cursorChar="_"
      />
    </div>
  );
}
`;export{e as default};