var e=`import { Check } from "lucide-react";
import { CenterMorphModal, CenterMorphModalContent, CenterMorphModalTrigger } from "./beui-center-morph-modal";

export default function Demo() {
  return (
    <div className="flex min-h-[220px] w-full items-center justify-center">
      <CenterMorphModal>
        <CenterMorphModalTrigger>
          <button
            type="button"
            className="inline-flex h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Open modal
          </button>
        </CenterMorphModalTrigger>

        <CenterMorphModalContent ariaLabel="Team offsite" ariaDescribedBy="center-morph-demo-description">
          <div className="p-7 sm:p-8">
            <p className="text-sm font-medium text-muted-foreground">Team offsite</p>
            <h2 className="mt-5 max-w-xs pr-8 text-2xl font-medium tracking-tight text-foreground">Everything is booked.</h2>
            <p id="center-morph-demo-description" className="mt-3 text-sm leading-relaxed text-muted-foreground">
              The modal grows out of the button that opened it and shrinks back into it when closed.
            </p>
            <div className="mt-7 space-y-3 border-y border-border py-5">
              {["Venue for 12 people", "Train tickets", "Dinner on Thursday"].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-foreground">
                  <Check className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </CenterMorphModalContent>
      </CenterMorphModal>
    </div>
  );
}
`;export{e as default};