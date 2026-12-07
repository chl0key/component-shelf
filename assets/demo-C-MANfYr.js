var e=`import { Book3D } from "./rare-book-3d";

const PAGES = [
  { title: "Chapter one", content: "Hover the book to open it, then click a page to turn it. Click a turned page to go back." },
  { quote: "Great design is not just what looks good. It also needs to perform.", author: "RareUI" },
  { title: "The end", content: "Move the pointer away and the book closes itself." },
];

export default function Demo() {
  return (
    <div className="flex h-[200px] w-[200px] items-center justify-center">
      <div className="origin-center scale-[0.55]">
        <Book3D title="Field Notes" subtitle="Volume I" pages={PAGES} />
      </div>
    </div>
  );
}
`;export{e as default};