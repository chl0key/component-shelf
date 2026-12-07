var e=`"use client";
// From interior.dev (https://github.com/ddoemonn/interior/blob/main/lib/demos/modal-demo.tsx), MIT. Copyright (c) 2026 ozzy.
// Adapted for Chloe's component shelf: default-export Demo, local import, theme tokens instead of site materials.

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Modal } from "./modal";

const EASE = [0.23, 1, 0.32, 1] as const;

export default function Demo() {
  const [open, setOpen] = useState(false);
  const [working, setWorking] = useState(false);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const confirm = () => {
    setWorking(true);
    timers.current.push(
      setTimeout(() => {
        setWorking(false);
        setOpen(false);
      }, 900),
    );
  };

  return (
    <div className="grid w-full place-items-center">
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="border border-border bg-background shadow-xs transition-transform active:translate-y-px h-9 rounded-[9px] px-3.5 text-[13px] font-medium text-foreground"
      >
        Delete project
      </button>

      <Modal
        open={open}
        onClose={() => (working ? undefined : setOpen(false))}
        initialFocusRef={cancelRef}
        closeOnBackdrop={!working}
        closeOnEscape={!working}
        title="Delete atlas-edge?"
        description="This removes the project, its deployments and its domains. It cannot be undone."
        footer={
          <>
            <button
              ref={cancelRef}
              type="button"
              onClick={() => setOpen(false)}
              className="h-8 rounded-[8px] border border-border px-3 text-[12.5px] font-medium text-foreground outline-none transition-colors duration-150 hover:bg-muted focus-visible:border-primary"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={confirm}
              className="grid h-8 place-items-center rounded-[8px] bg-foreground px-3 text-[12.5px] font-medium text-background outline-none transition-colors duration-150 hover:bg-foreground focus-visible:shadow-[inset_0_0_0_1px_var(--primary)]"
            >
              <span aria-hidden className="invisible col-start-1 row-start-1">
                Deleting
              </span>
              <motion.span
                aria-hidden
                className="col-start-1 row-start-1"
                initial={false}
                animate={{ opacity: working ? 0 : 1 }}
                transition={{ duration: 0.16, ease: EASE }}
              >
                Delete
              </motion.span>
              <motion.span
                aria-hidden
                className="col-start-1 row-start-1"
                initial={false}
                animate={{ opacity: working ? 1 : 0 }}
                transition={{ duration: 0.16, ease: EASE }}
              >
                Deleting
              </motion.span>
              <span className="sr-only">{working ? "Deleting" : "Delete"}</span>
            </button>
          </>
        }
      >
        <p className="text-muted-foreground">
          Four deployments and one custom domain are attached.
        </p>
      </Modal>
    </div>
  );
}
`;export{e as default};