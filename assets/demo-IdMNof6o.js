var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Button } from "../ll-button/ll-button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../ll-card/ll-card"

function Example() {
  return (
    <Card className="w-[350px]">
      <CardHeader>
        <CardTitle>Notifications</CardTitle>
        <CardDescription>Choose what lands in your inbox.</CardDescription>
        <CardAction><Button variant="link" size="sm">Reset</Button></CardAction>
      </CardHeader>
      <CardContent>…</CardContent>
      <CardFooter className="border-t"><Button>Save</Button></CardFooter>
    </Card>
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