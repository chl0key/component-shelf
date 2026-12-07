var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import * as React from "react"
import { Dropzone } from "../ll-dropzone/ll-dropzone"

function Example() {
  const [files, setFiles] = React.useState<File[]>([])
  return <Dropzone accept="image/*" maxSize={5 * 1024 * 1024} maxFiles={4} files={files} onFilesChange={setFiles} />
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};