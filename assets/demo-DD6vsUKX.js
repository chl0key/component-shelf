var e=`import GoesOutComesInUnderline from "./fancy-underline-goes-out-comes-in";

export default function Demo() {
  return (
    <div className="flex flex-col gap-1 text-xl uppercase text-primary">
      <a href="#" onClick={(e) => e.preventDefault()}><GoesOutComesInUnderline direction="left">fancy@fancy.dev</GoesOutComesInUnderline></a>
      <a href="#" onClick={(e) => e.preventDefault()}><GoesOutComesInUnderline direction="right">hello@fancy.dev</GoesOutComesInUnderline></a>
    </div>
  );
}
`;export{e as default};