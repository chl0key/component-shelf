var e=`import { Camera } from "lucide-react";
import { useEffect, useState } from "react";
import ContentSkeleton from "./smooth-content-skeleton";

export default function Demo() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1250);
    return () => window.clearTimeout(timer);
  }, []);
  return (
    <div className="smooth-scope flex w-[300px] flex-col items-center gap-3">
      <div className="flex w-full items-center gap-4 rounded-xl border border-border bg-background p-4">
        <ContentSkeleton className="shrink-0 rounded-full" loading={loading}>
          <div className="grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
            <Camera aria-hidden="true" className="size-5" />
          </div>
        </ContentSkeleton>
        <div className="min-w-0 space-y-1.5">
          <ContentSkeleton className="rounded-md" loading={loading}>
            <p className="text-base font-semibold text-foreground">Field Notes</p>
          </ContentSkeleton>
          <ContentSkeleton className="w-fit rounded-md" loading={loading}>
            <p className="text-sm text-muted-foreground">Photography journal</p>
          </ContentSkeleton>
        </div>
      </div>
      <button className="rounded-full border border-border px-3 py-1 text-xs text-foreground hover:bg-muted" onClick={() => setLoading((v) => !v)} type="button">
        {loading ? "Show content" : "Show skeleton"}
      </button>
    </div>
  );
}
`;export{e as default};