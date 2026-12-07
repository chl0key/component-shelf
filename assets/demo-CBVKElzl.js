var e=`import { StickyNotePolaroidFrame } from "./sticky-note-polaroid";

export default function Demo() {
  return (
    <div style={{ zoom: 0.5 }}>
      <StickyNotePolaroidFrame
        noteBody="open studio this weekend, drop by anytime"
        noteFooter="see you there"
        mediaClassName="aspect-square"
      >
        <div className="size-full bg-gradient-to-br from-amber-200 via-rose-300 to-indigo-400" />
      </StickyNotePolaroidFrame>
    </div>
  );
}
`;export{e as default};