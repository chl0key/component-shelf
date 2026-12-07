var e=`import { useId, useState } from "react";
import { CARD_TARGET_CLASS, Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./beui-card";

const SUMMARY = [
  { label: "Plan", value: "Team, yearly" },
  { label: "Seats", value: "12" },
];

export default function Demo() {
  const [checked, setChecked] = useState(true);
  const descriptionId = useId();
  return (
    <div className="flex w-[300px] flex-col gap-3">
      <Card size="compact" interactive selected={checked}>
        <CardHeader>
          <CardTitle>Signed contract</CardTitle>
          <CardDescription id={descriptionId}>The final PDF with every signature.</CardDescription>
          <CardAction>
            <button
              type="button"
              role="checkbox"
              aria-checked={checked}
              onClick={() => setChecked((c) => !c)}
              aria-label="Signed contract"
              aria-describedby={descriptionId}
              className={\`flex size-5 items-center justify-center rounded-md border border-border text-xs \${checked ? "bg-foreground text-background" : ""} \${CARD_TARGET_CLASS}\`}
            >
              {checked ? "✓" : ""}
            </button>
          </CardAction>
        </CardHeader>
      </Card>
      <Card size="compact">
        <CardHeader>
          <CardTitle as="h3">Review order</CardTitle>
          <CardDescription>Check the details before you confirm.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="divide-y divide-border">
            {SUMMARY.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-4 py-2 first:pt-0 last:pb-0">
                <dt className="text-muted-foreground">{row.label}</dt>
                <dd className="font-medium text-foreground">{row.value}</dd>
              </div>
            ))}
          </dl>
        </CardContent>
        <CardFooter className="justify-end">
          <button type="button" className="rounded-full bg-foreground px-3 py-1.5 text-xs font-medium text-background">
            Confirm order
          </button>
        </CardFooter>
      </Card>
    </div>
  );
}
`;export{e as default};