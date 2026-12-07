var e=`import ToastTabs from "./rare-toast-tabs";

// Initials avatars drawn inline, so the demo needs no outside image host.
const avatar = (initials: string, bg: string) =>
  "data:image/svg+xml," +
  encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" fill="\${bg}"/><text x="32" y="40" font-family="sans-serif" font-size="22" font-weight="600" fill="#fff" text-anchor="middle">\${initials}</text></svg>\`,
  );

const tabs = [
  { id: 1, image: avatar("SJ", "#c2410c"), title: "Sarah Jenkins", description: "The workflow integration is simply seamless. It has completely transformed." },
  { id: 2, image: avatar("MT", "#0f766e"), title: "Mark Thompson", description: "I was skeptical at first, but the snappy animations and clean UI make it a joy to use daily." },
  { id: 3, image: avatar("AR", "#4338ca"), title: "Alex Riviera", description: "Finally, a solution that treats dark mode as a first-class citizen." },
];

export default function Demo() {
  return <ToastTabs tabs={tabs} className="max-w-[340px] gap-5" />;
}
`;export{e as default};