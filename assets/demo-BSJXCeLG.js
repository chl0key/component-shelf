var e=`import Letter3DSwap from "./fancy-letter-3d-swap";

export default function Demo() {
  return (
    <Letter3DSwap
      mainClassName="text-3xl lowercase bg-background cursor-pointer"
      frontFaceClassName="bg-background text-foreground"
      secondFaceClassName="bg-background text-foreground"
      rotateDirection="top"
      staggerDuration={0.03}
      staggerFrom="first"
      transition={{ type: "spring", damping: 25, stiffness: 160 }}
    >
      Hover me to flip
    </Letter3DSwap>
  );
}
`;export{e as default};