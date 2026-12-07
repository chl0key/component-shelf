var e=`import { useRef } from "react";
import StackingCards, { StackingCardItem } from "./fancy-stacking-cards";

const CARDS = [
  { title: "The Guiding Light", color: "bg-orange-500" },
  { title: "Life Beneath the Waves", color: "bg-sky-600" },
  { title: "Alone on the Open Sea", color: "bg-rose-500" },
  { title: "The Art of Sailing", color: "bg-teal-600" },
];

export default function Demo() {
  const container = useRef<HTMLDivElement>(null);
  return (
    <div ref={container} className="h-[200px] w-[360px] overflow-auto rounded-xl border border-border bg-background">
      <StackingCards totalCards={CARDS.length} scrollOptions={{ container }}>
        <div className="grid h-[200px] place-items-center text-lg font-bold uppercase text-foreground">Scroll down ↓</div>
        {CARDS.map(({ title, color }, index) => (
          <StackingCardItem key={title} index={index} className="h-[200px]">
            <div className={\`\${color} mx-auto flex h-[80%] w-11/12 items-end rounded-2xl p-5 text-lg font-bold text-white\`}>
              {title}
            </div>
          </StackingCardItem>
        ))}
      </StackingCards>
    </div>
  );
}
`;export{e as default};