var e=`import { AvatarGroup } from "./beui-avatar-group";

// Local placeholder avatars (SVG drawn in code), so the demo needs no web images.
const face = (bg: string) =>
  \`data:image/svg+xml;utf8,\${encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96"><rect width="96" height="96" fill="\${bg}"/><circle cx="48" cy="38" r="18" fill="white" fill-opacity="0.85"/><ellipse cx="48" cy="92" rx="32" ry="26" fill="white" fill-opacity="0.85"/></svg>\`,
  )}\`;

const MEMBERS = [
  { id: "maya", name: "Maya Chen", src: face("#f97316") },
  { id: "leo", name: "Leo Hart", src: face("#0ea5e9") },
  { id: "ines", name: "Ines Duarte", src: face("#8b5cf6") },
  { id: "sam", name: "Sam Okafor", src: face("#14b8a6") },
  { id: "noah", name: "Noah Berg", src: face("#ef4444") },
  { id: "aria", name: "Aria Patel" },
  { id: "zoe", name: "Zoe Laurent", src: face("#22c55e") },
  { id: "kai", name: "Kai Moreno" },
];

export default function Demo() {
  return <AvatarGroup members={MEMBERS} max={4} size="lg" label="Project members" />;
}
`;export{e as default};