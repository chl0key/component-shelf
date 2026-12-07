var e=`import { DeleteButton } from "./beui-delete-button";

export default function Demo() {
  return (
    <DeleteButton
      onDelete={async () => {
        // Replace with your own request; Deleting shows until it settles.
        await new Promise((resolve) => setTimeout(resolve, 800));
      }}
    />
  );
}
`;export{e as default};