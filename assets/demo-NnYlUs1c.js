var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Alert, AlertDescription, AlertTitle } from "../ll-alert/ll-alert"
import { Icon } from "../ll-icon/ll-icon"

function Example() {
  return (
    <Alert variant="destructive">
      <Icon name="circle-alert" />
      <AlertTitle>Unable to process your payment.</AlertTitle>
      <AlertDescription>Please verify your billing information and try again.</AlertDescription>
    </Alert>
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