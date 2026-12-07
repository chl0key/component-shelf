var e=`import { ArrowRight } from "lucide-react";
import { ThreeDButton } from "./three-d-button";

export default function Demo() {
  return (
    <div className="flex items-center gap-3">
      <ThreeDButton>
        Continue <ArrowRight />
      </ThreeDButton>
      <ThreeDButton variant="soft">Cancel</ThreeDButton>
      <ThreeDButton variant="muted" size="sm">
        Skip
      </ThreeDButton>
    </div>
  );
}
`;export{e as default};