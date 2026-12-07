var e=`import {
  Bot,
  Bug,
  FileText,
  ImagePlus,
  ListChecks,
  Puzzle,
  ScanSearch,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PromptInput } from "./beui-prompt-input";
import { EASE_OUT } from "./lib/ease";

// Type "/" in the input to list these.
const COMMANDS = [
  { value: "review", label: "Review", description: "Check the open changes", icon: <ScanSearch /> },
  { value: "fix", label: "Fix", description: "Repair a failing test", icon: <Bug /> },
  { value: "plan", label: "Plan", description: "Break the task into steps", icon: <ListChecks /> },
  { value: "summarize", label: "Summarize", description: "Shorten the thread", icon: <FileText /> },
];

const MODELS = [
  { value: "fast", label: "Fast model", icon: <Bot /> },
  { value: "balanced", label: "Balanced model", icon: <Bot /> },
  { value: "deep", label: "Deep-thinking model", icon: <Bot /> },
];

const ACTIONS = [
  {
    value: "image",
    label: "Attach image",
    description: "Add a screenshot or visual reference.",
    icon: <ImagePlus />,
  },
  {
    value: "skill",
    label: "Use a skill",
    description: "Give the agent a specialized workflow.",
    icon: <Puzzle />,
  },
  {
    value: "context",
    label: "Add context",
    description: "Include a file with supporting details.",
    icon: <FileText />,
  },
];

export default function Demo() {
  const reduce = useReducedMotion() ?? false;
  const timer = useRef<number | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState<string>();
  const [notice, setNotice] = useState<string>();

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
    },
    [],
  );

  const submit = (prompt: string) => {
    setSent(undefined);
    setNotice(undefined);
    setLoading(true);
    timer.current = window.setTimeout(() => {
      setLoading(false);
      setSent(prompt);
    }, 900);
  };

  const stop = () => {
    if (timer.current) window.clearTimeout(timer.current);
    setLoading(false);
  };

  return (
    <div className="flex h-[260px] w-[360px] flex-col justify-center">
      <PromptInput
        models={MODELS}
        actions={ACTIONS}
        defaultModel="balanced"
        defaultValue="Review the current implementation and suggest the next improvement."
        loading={loading}
        onSubmit={submit}
        onStop={stop}
        onAction={(action) => {
          const selected = ACTIONS.find((item) => item.value === action);
          setNotice(selected ? \`\${selected.label} selected.\` : undefined);
        }}
        commands={COMMANDS}
        onCommand={(command) => setNotice(\`Command /\${command} added.\`)}
      />
      <div className="h-8 px-2 pt-2 text-xs text-muted-foreground">
        <AnimatePresence mode="wait">
          {sent || notice ? (
            <motion.p
              key={sent ?? notice}
              initial={reduce ? { opacity: 1 } : { opacity: 0, y: 3 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.18, ease: EASE_OUT }}
            >
              {sent ? "Prompt sent to the selected model." : notice}
            </motion.p>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
`;export{e as default};