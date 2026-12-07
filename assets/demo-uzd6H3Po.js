var e=`import { confetti } from "./beui-confetti";

export default function Demo() {
  return (
    <button
      type="button"
      onClick={(event) => confetti({ origin: event.currentTarget })}
      className="inline-flex h-10 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background press"
    >
      Celebrate
    </button>
  );
}
`;export{e as default};