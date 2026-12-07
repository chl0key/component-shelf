var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Page, PageContent, PageDescription, PageFooter, PageHeader, PageTitle } from "../ll-page/ll-page"

function Example() {
  return (
    <Page as="main" holes reinforced>
      <PageHeader>
        <PageTitle>Field notes</PageTitle>
        <PageDescription>A week of small observations.</PageDescription>
      </PageHeader>
      <PageContent>…</PageContent>
      <PageFooter>- 3 -</PageFooter>
    </Page>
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