var e=`import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Home, Mail, Plus, Settings, User } from "lucide-react";
import GooeySvgFilter from "./fancy-gooey-svg-filter";

const ITEMS = [Home, Mail, User, Settings];

export default function Demo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative h-[200px] w-[360px]">
      <GooeySvgFilter id="fancy-gooey-demo" strength={5} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ filter: "url(#fancy-gooey-demo)" }}>
        <AnimatePresence>
          {open &&
            ITEMS.map((Icon, i) => (
              <motion.span
                key={i}
                className="absolute flex size-11 items-center justify-center rounded-full bg-foreground text-background"
                initial={{ x: 0, opacity: 0 }}
                animate={{ x: (i + 1) * 40 - 100 - 40 * (i >= 2 ? -1 : 0) * 0, y: 0, opacity: 1 }}
                exit={{ x: 0, opacity: 0, transition: { delay: (ITEMS.length - i) * 0.05, duration: 0.4, type: "spring", bounce: 0 } }}
                transition={{ delay: i * 0.05, duration: 0.4, type: "spring", bounce: 0 }}
              >
                <Icon className="size-4" />
              </motion.span>
            ))}
        </AnimatePresence>
        <button
          type="button"
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="relative flex size-11 items-center justify-center rounded-full bg-foreground text-background"
        >
          <Plus className={\`size-5 transition-transform \${open ? "rotate-45" : ""}\`} />
        </button>
      </div>
    </div>
  );
}
`;export{e as default};