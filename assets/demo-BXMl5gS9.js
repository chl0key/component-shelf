var e=`import ElasticLine from "./fancy-elastic-line";

export default function Demo() {
  return (
    <div className="relative h-[200px] w-[360px] overflow-hidden text-foreground">
      <div className="absolute inset-0 z-10 px-6">
        <ElasticLine releaseThreshold={50} strokeWidth={1} animateInTransition={{ type: "spring", stiffness: 300, damping: 30, delay: 0.15 }} />
      </div>
      <div className="flex h-full flex-col justify-center px-6">
        <p className="pb-10 text-2xl font-medium uppercase">Fancy components</p>
        <p className="pt-6 text-sm text-muted-foreground">Grab the line and pluck it.</p>
      </div>
    </div>
  );
}
`;export{e as default};