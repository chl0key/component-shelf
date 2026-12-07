var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Folder, FolderContent, FolderTab, FolderTabs } from "../ll-folder/ll-folder"

function Example() {
  return (
    <Folder defaultValue="inbox" className="w-80">
      <FolderTabs aria-label="Mail">
        <FolderTab value="inbox">Inbox</FolderTab>
        <FolderTab value="drafts">Drafts</FolderTab>
      </FolderTabs>
      <FolderContent value="inbox">Three letters are waiting.</FolderContent>
      <FolderContent value="drafts">Two drafts.</FolderContent>
    </Folder>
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