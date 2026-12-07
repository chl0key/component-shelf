var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/dropdowns/workspace-switcher-dropdown.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, brand icons copied into the folder.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  cloneElement,
  type ComponentPropsWithoutRef,
  type ReactElement,
} from "react";

import { cn } from "@/lib/utils";

import { ChevronsUpDown, Plus } from "lucide-react";
import { NextJs } from "./next-js-icon";
import { Vercel } from "./vercel-icon";
import { Github } from "./github-icon";

export type WorkspaceItem = Readonly<{
  id: string;
  name?: string;
  icon?: ReactElement;
  plan?: string;
  active?: boolean;
  separator?: boolean;
}>;

export type WorkspaceSwitcherDropdownProps = Readonly<
  {
    triggerAriaLabel?: string;
    menuAriaLabel?: string;
    createLabel?: string;
    workspaces?: readonly WorkspaceItem[];
    onWorkspaceChange?: (workspace: WorkspaceItem) => void;
    onCreateWorkspace?: () => void;
  } & ComponentPropsWithoutRef<"div">
>;

const defaultWorkspaces: readonly WorkspaceItem[] = [
  {
    id: "appui",
    name: "App UI",
    icon: <NextJs />,
    plan: "Pro",
    active: true,
  },
  {
    id: "vercel",
    name: "Vercel Team",
    icon: <Vercel />,
    plan: "Free",
  },
  {
    id: "github",
    name: "Open Source",
    icon: <Github />,
    plan: "Team",
  },
  { id: "separator-create", separator: true },
  { id: "create", name: "Create workspace" },
];

type WorkspaceRowProps = Readonly<{
  item: WorkspaceItem;
  onSelect: (item: WorkspaceItem) => void;
  createLabel: string;
}>;

function WorkspaceRow({ item, onSelect, createLabel }: WorkspaceRowProps) {
  if (item.separator) {
    return <hr className="border-0 border-t border-border" />;
  }

  const isCreate = item.id === "create";

  return (
    <button
      type="button"
      role="menuitem"
      aria-label={isCreate ? createLabel : item.name}
      aria-current={item.active ? "true" : undefined}
      onClick={() => onSelect(item)}
      className={cn(
        "flex w-full cursor-pointer items-center gap-2.5 px-3 py-2 text-left text-[12px] font-medium transition-colors",
        item.active
          ? "bg-muted text-foreground"
          : "text-foreground hover:bg-muted",
      )}
    >
      <span className="flex size-6 shrink-0 items-center justify-center text-muted-foreground">
        {isCreate ? (
          <Plus size={14} strokeWidth={2} />
        ) : item.icon ? (
          cloneElement(item.icon as ReactElement<{ size?: number }>, {
            size: 14,
          })
        ) : null}
      </span>
      <span className="min-w-0 flex-1 truncate">
        {isCreate ? createLabel : item.name}
      </span>
      {!isCreate && item.plan ? (
        <span className="shrink-0 text-[10px] text-muted-foreground">
          {item.plan}
        </span>
      ) : null}
    </button>
  );
}

// Org switcher — rectangular bar trigger, inline expand menu (same width).
export const WorkspaceSwitcherDropdown = forwardRef<
  HTMLDivElement,
  WorkspaceSwitcherDropdownProps
>(
  (
    {
      triggerAriaLabel = "Switch workspace",
      menuAriaLabel = "Workspace list",
      createLabel = "Create workspace",
      workspaces = defaultWorkspaces,
      onWorkspaceChange,
      onCreateWorkspace,
      className,
      ...props
    },
    ref,
  ) => {
    const [open, setOpen] = useState(false);
    const rootRef = useRef<HTMLDivElement>(null);
    const menuId = useId();

    const activeWorkspace =
      workspaces.find((w) => w.active && !w.separator) ??
      workspaces.find((w) => !w.separator && w.id !== "create");

    useEffect(() => {
      const closeOnOutside = (event: globalThis.MouseEvent) => {
        if (!rootRef.current?.contains(event.target as Node)) {
          setOpen(false);
        }
      };

      const closeOnEscape = (event: KeyboardEvent) => {
        if (event.key === "Escape") setOpen(false);
      };

      document.addEventListener("mousedown", closeOnOutside);
      document.addEventListener("keydown", closeOnEscape);
      return () => {
        document.removeEventListener("mousedown", closeOnOutside);
        document.removeEventListener("keydown", closeOnEscape);
      };
    }, []);

    const handleWorkspaceSelect = (item: WorkspaceItem) => {
      setOpen(false);
      if (item.id === "create") {
        onCreateWorkspace?.();
      } else {
        onWorkspaceChange?.(item);
      }
    };

    const toggleOpen = () => setOpen((prev) => !prev);

    return (
      <div
        ref={ref}
        data-slot="workspace-switcher-dropdown"
        className={cn("relative inline-block font-sans", className)}
        {...props}
      >
        <div
          ref={rootRef}
          className={cn(
            "w-56 overflow-hidden rounded-lg border border-border bg-background",
            open && "shadow-[0_12px_32px_-12px_rgba(0,0,0,0.1)]",
          )}
        >
          <button
            type="button"
            aria-label={\`\${triggerAriaLabel}: \${activeWorkspace?.name ?? "Workspace"}\`}
            aria-expanded={open}
            aria-haspopup="menu"
            aria-controls={open ? menuId : undefined}
            onClick={toggleOpen}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                toggleOpen();
              }
            }}
            className="flex w-full cursor-pointer items-center gap-2.5 px-3 py-2.5 text-left"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded-md border border-border bg-muted">
              {activeWorkspace?.icon ? (
                cloneElement(
                  activeWorkspace.icon as ReactElement<{ size?: number }>,
                  { size: 15 },
                )
              ) : (
                <span className="text-[10px] font-semibold text-muted-foreground">
                  {activeWorkspace?.name?.charAt(0) ?? "W"}
                </span>
              )}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block truncate text-[12px] font-medium text-foreground">
                {activeWorkspace?.name ?? "Workspace"}
              </span>
              {activeWorkspace?.plan ? (
                <span className="mt-0.5 block truncate text-[10px] text-muted-foreground">
                  {activeWorkspace.plan} plan
                </span>
              ) : null}
            </span>

            <ChevronsUpDown size={14} className="shrink-0 text-muted-foreground" />
          </button>

          {open ? (
            <div
              id={menuId}
              role="menu"
              aria-label={menuAriaLabel}
              className="border-t border-border py-1"
            >
              {workspaces.map((item) => (
                <WorkspaceRow
                  key={item.id}
                  item={item}
                  createLabel={createLabel}
                  onSelect={handleWorkspaceSelect}
                />
              ))}
            </div>
          ) : null}
        </div>
      </div>
    );
  },
);

WorkspaceSwitcherDropdown.displayName = "WorkspaceSwitcherDropdown";
`;export{e as default};