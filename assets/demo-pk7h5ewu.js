var e=`import { LayoutGroup, motion } from "motion/react";
import TextRotate from "./fancy-text-rotate";

export default function Demo() {
  return (
    <div className="flex items-center text-3xl text-foreground">
      <LayoutGroup>
        <motion.p className="flex whitespace-pre" layout>
          <motion.span className="pt-1" layout transition={{ type: "spring", damping: 30, stiffness: 400 }}>
            Make it{" "}
          </motion.span>
          <TextRotate
            texts={["work!", "fancy ✽", "right", "fast", "fun", "rock"]}
            mainClassName="text-white px-2 bg-[#ff5941] overflow-hidden py-1 justify-center rounded-lg"
            staggerFrom="last"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-120%" }}
            staggerDuration={0.025}
            splitLevelClassName="overflow-hidden pb-1"
            transition={{ type: "spring", damping: 30, stiffness: 400 }}
            rotationInterval={2000}
          />
        </motion.p>
      </LayoutGroup>
    </div>
  );
}
`;export{e as default};