var e=`"use client";

import { useRef, useState } from "react";
import { DistortionWave } from "./distortion-waves";

export default function Demo() {
  const [sent, setSent] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  const panel = "flex h-56 w-72 flex-col justify-between bg-card p-5 text-card-foreground";

  return (
    <DistortionWave
      revealed={sent}
      source={button}
      className="overflow-hidden rounded-[22px] border border-border"
      revealedContent={
        <div className={panel}>
          <div>
            <p className="text-xs text-muted-foreground">Sent</p>
            <p className="mt-1 text-2xl font-semibold">$240.00</p>
            <p className="mt-1 text-sm text-muted-foreground">to Sam, arriving today</p>
          </div>
        </div>
      }
      overlay={
        <div className="pointer-events-none absolute inset-x-5 bottom-5 flex justify-center">
          <button
            ref={button}
            type="button"
            onClick={() => setSent((v) => !v)}
            className="pointer-events-auto w-full rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
          >
            {sent ? "Back" : "Confirm transfer"}
          </button>
        </div>
      }
    >
      <div className={panel}>
        <div>
          <p className="text-xs text-muted-foreground">Review</p>
          <p className="mt-1 text-2xl font-semibold">$240.00</p>
          <p className="mt-1 text-sm text-muted-foreground">to Sam from Everyday account</p>
        </div>
      </div>
    </DistortionWave>
  );
}
`;export{e as default};