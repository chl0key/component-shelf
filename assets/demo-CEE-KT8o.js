var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { H1, Lead, P, InlineCode, Prose } from "../ll-typography/ll-typography"

function Article() {
  return (
    <article>
      <H1>Notes on keeping a notebook</H1>
      <Lead>A small argument you have with yourself.</Lead>
      <P>Run <InlineCode>npm run notes</InlineCode> to see them.</P>
    </article>
  )
}

export default function Demo() {
  return (
    <div className="ll-scope min-w-[360px] rounded-xl p-6">
      <Article />
    </div>
  )
}
`;export{e as default};