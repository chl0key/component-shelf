var e=`import { SendButton } from "./beui-send-button";

export default function Demo() {
  return (
    <SendButton
      onSend={async () => {
        // Replace with your request; Sending shows until it settles.
        await new Promise((resolve) => setTimeout(resolve, 800));
      }}
    />
  );
}
`;export{e as default};