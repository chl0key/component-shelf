var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Icon } from "../ll-icon/ll-icon"
import {
  Attachment,
  AttachmentAction,
  AttachmentActions,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentProgress,
  AttachmentTitle,
} from "../ll-attachment/ll-attachment"

function Example() {
  return (
    <Attachment state="uploading">
      <AttachmentMedia>
        <Icon name="file-code" />
      </AttachmentMedia>
      <AttachmentContent>
        <AttachmentTitle>tags-list.tsx</AttachmentTitle>
        <AttachmentDescription>Uploading 42 %</AttachmentDescription>
        <AttachmentProgress value={42} aria-label="Upload progress" />
      </AttachmentContent>
      <AttachmentActions>
        <AttachmentAction aria-label="Cancel upload"><Icon name="x" /></AttachmentAction>
      </AttachmentActions>
    </Attachment>
  )
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Example />
    </div>
  )
}
`;export{e as default};