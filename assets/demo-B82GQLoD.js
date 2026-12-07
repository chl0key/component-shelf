var e=`import { Plus, Settings, Trash2 } from "lucide-react";
import { ThreeDIconButton } from "./three-d-icon-button";

export default function Demo() {
  return (
    <div className="flex items-center gap-3">
      <ThreeDIconButton label="Add" variant="solid">
        <Plus />
      </ThreeDIconButton>
      <ThreeDIconButton label="Settings" variant="soft">
        <Settings />
      </ThreeDIconButton>
      <ThreeDIconButton label="Delete" variant="muted">
        <Trash2 />
      </ThreeDIconButton>
    </div>
  );
}
`;export{e as default};