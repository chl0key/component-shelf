var e=`// Demo built from the coss ui examples (MIT, Copyright (c) 2025 coss.com and Origin UI).
import { ToastProvider } from "./coss-toast";
import PToast1 from "./demos/p-toast-1";
import PToast2 from "./demos/p-toast-2";
import PToast3 from "./demos/p-toast-3";

export default function Demo() {
  return (
    <ToastProvider>
      <div className="flex flex-wrap items-center justify-center gap-6">
        <PToast1 />
        <PToast2 />
        <PToast3 />
      </div>
    </ToastProvider>
  );
}
`;export{e as default};