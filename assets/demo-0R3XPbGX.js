var e=`import CenterUnderline from "./fancy-underline-center";

export default function Demo() {
  return (
    <div className="flex flex-col gap-1 text-xl uppercase text-primary">
      <a href="#" onClick={(e) => e.preventDefault()}><CenterUnderline>LinkedIn</CenterUnderline></a>
      <a href="#" onClick={(e) => e.preventDefault()}><CenterUnderline>Instagram</CenterUnderline></a>
    </div>
  );
}
`;export{e as default};