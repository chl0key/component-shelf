var e=`// Demo written for the shelf; components from Looseleaf (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Desk } from "../ll-desk/ll-desk"
import { Page, PageHeader, PageTitle } from "../ll-page/ll-page"

function Example() {
  return (
    <Desk objects={["coffee", "pencil"]} className="min-h-72 w-[420px] px-6 py-10">
      <Page width="sm">
        <PageHeader><PageTitle>Monday</PageTitle></PageHeader>
      </Page>
    </Desk>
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