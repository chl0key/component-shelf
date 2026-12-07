var e=`import { FileInput } from "./file-input";

// Pretend upload so the loading state shows before the preview.
const fakeUpload = () => new Promise<void>((resolve) => setTimeout(resolve, 1600));

export default function Demo() {
  return <FileInput onFileChange={fakeUpload} />;
}
`;export{e as default};