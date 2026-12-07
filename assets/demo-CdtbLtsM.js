var e=`import { VoiceNote } from "./beui-voice-note";

export default function Demo() {
  return (
    <VoiceNote
      className="max-w-sm"
      onRecordStart={() => {
        // Start your MediaRecorder here and pass its level to \`level\`.
      }}
      onSend={(durationMs) => {
        // Stop the recorder and upload the clip; durationMs is its length.
        void durationMs;
      }}
    />
  );
}
`;export{e as default};