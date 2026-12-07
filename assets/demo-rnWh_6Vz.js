var e=`import { AnnotatedText } from "./annotated-text";

export default function Demo() {
  return (
    <p className="max-w-[320px] text-center text-lg leading-[2.2] text-foreground">
      Ship the <AnnotatedText variant="circle">draft</AnnotatedText> today, keep it{" "}
      <AnnotatedText variant="wavy" color="text-purple-400">rough</AnnotatedText>, and{" "}
      <AnnotatedText variant="highlight" color="text-yellow-200">ask for notes</AnnotatedText>{" "}
      <AnnotatedText variant="crossOut">tomorrow</AnnotatedText>.
    </p>
  );
}
`;export{e as default};