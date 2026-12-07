var e=`// Demo adapted from the Looseleaf docs example (MIT, Copyright (c) 2026 Looseleaf contributors).
import { Field, FieldDescription, FieldError, FieldGroup, FieldLabel } from "../ll-field/ll-field"
import { Input } from "../ll-input/ll-input"

function Example() {
  return (
    <FieldGroup className="max-w-sm">
      <Field data-invalid="true">
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <Input id="email" aria-invalid aria-describedby="email-error" />
        <FieldDescription>We send one page a week.</FieldDescription>
        <FieldError id="email-error">Enter an address like ada@notes.dev.</FieldError>
      </Field>
    </FieldGroup>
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