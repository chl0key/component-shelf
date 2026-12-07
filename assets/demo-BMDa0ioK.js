var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Notebook, NotebookPage, NotebookTitle, NotebookTurn } from "../ll-notebook/ll-notebook"

function Example() {
  return (
    <Notebook binding="spiral" curl className="w-[30rem]" defaultValue="mon">
      <NotebookPage value="mon">
        <NotebookTitle>Monday</NotebookTitle>
        <p>Rain on the window, three cups of tea.</p>
      </NotebookPage>
      <NotebookPage value="tue">
        <NotebookTitle>Tuesday</NotebookTitle>
      </NotebookPage>
      <NotebookTurn to="tue">Next: Tuesday</NotebookTurn>
    </Notebook>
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