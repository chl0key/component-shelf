var e=`// Demo written for the shelf.
import { ScrollArea } from "./origin-scroll-area";

const tags = Array.from({ length: 40 }, (_, i) => \`v1.\${40 - i}.0\`);

export default function Demo() {
  return (
    <ScrollArea className="h-64 w-56 rounded-md border">
      <div className="p-4">
        <h4 className="mb-3 font-medium text-sm">Releases</h4>
        {tags.map((tag) => (
          <div className="border-b py-2 text-sm last:border-0" key={tag}>
            {tag}
          </div>
        ))}
      </div>
    </ScrollArea>
  );
}
`;export{e as default};