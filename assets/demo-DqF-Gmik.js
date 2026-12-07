var e=`import ComesInGoesOutUnderline from "./fancy-underline-comes-in-goes-out";

export default function Demo() {
  return (
    <div className="flex flex-col gap-1 text-xl uppercase text-primary">
      <a href="#" onClick={(e) => e.preventDefault()}><ComesInGoesOutUnderline direction="right">Instagram</ComesInGoesOutUnderline></a>
      <a href="#" onClick={(e) => e.preventDefault()}><ComesInGoesOutUnderline direction="left">X (Twitter)</ComesInGoesOutUnderline></a>
    </div>
  );
}
`;export{e as default};