var e=`import { RefreshButton } from "./beui-refresh-button";

export default function Demo() {
  return (
    <RefreshButton
      onRefresh={async () => {
        // Replace with your refetch; the arrows spin until it settles.
        await new Promise((resolve) => setTimeout(resolve, 1200));
      }}
    />
  );
}
`;export{e as default};