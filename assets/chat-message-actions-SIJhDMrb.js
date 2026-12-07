var e=`"use client";

// From coss ui (https://github.com/cosscom/ui/tree/main/apps/ui/registry/default/chat), MIT. Copyright (c) 2025 coss.com and Origin UI.
// Adapted for Chloe's component shelf: imports point at files in this folder.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
// The above copyright notice and this permission notice shall be included in all
// copies or substantial portions of the Software.
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.
import { CornerDownLeftIcon, EllipsisIcon } from "lucide-react";
import type { ComponentProps, ReactElement, ReactNode, RefObject } from "react";
import { useRef, useState } from "react";
import { Button } from "../coss-button/coss-button";
import { Menu, MenuPopup, MenuTrigger } from "../coss-menu/coss-menu";
import { Toolbar, ToolbarButton } from "../coss-toolbar/coss-toolbar";
import {
  Tooltip,
  TooltipPopup,
  TooltipTrigger,
} from "../coss-tooltip/coss-tooltip";
import { useChatPopupDismissal } from "./hooks/use-chat-popup-dismissal";

export type ChatMessageActionToolbarProps = {
  side: "incoming" | "outgoing";
  toolbarLabel: string;
  reactionPicker?: (toolbarRef: RefObject<HTMLDivElement | null>) => ReactNode;
  menuTriggerRef?: RefObject<HTMLButtonElement | null>;
  menuFinalFocus?: ComponentProps<typeof MenuPopup>["finalFocus"];
} & (
  | { onReply: () => void; replyLabel: string; replyTooltip: string }
  | { onReply?: never; replyLabel?: never; replyTooltip?: never }
) &
  (
    | { menuChildren: ReactNode; moreLabel: string; moreTooltip: string }
    | { menuChildren?: never; moreLabel?: never; moreTooltip?: never }
  );

export function ChatMessageActionToolbar({
  side,
  toolbarLabel,
  reactionPicker,
  replyLabel,
  replyTooltip,
  onReply,
  moreLabel,
  moreTooltip,
  menuChildren,
  menuTriggerRef: suppliedMenuTriggerRef,
  menuFinalFocus,
}: ChatMessageActionToolbarProps): ReactElement | null {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuDismissedOutside, setMenuDismissedOutside] = useState(false);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const ownMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const menuTriggerRef = suppliedMenuTriggerRef ?? ownMenuTriggerRef;

  useChatPopupDismissal(menuOpen, menuTriggerRef, () => setMenuOpen(false));

  if (!reactionPicker && !onReply && !menuChildren) return null;

  return (
    <Toolbar
      ref={toolbarRef}
      aria-label={toolbarLabel}
      data-slot="chat-message-action-toolbar"
      className="z-10 min-w-max flex-none items-center gap-0 self-center rounded-full bg-transparent p-0.5 opacity-0 pointer-coarse:opacity-100 transition-opacity group-hover/message:opacity-100 has-data-popup-open:opacity-100 has-focus-visible:opacity-100 motion-reduce:transition-none"
    >
      {reactionPicker?.(toolbarRef)}
      {onReply && (
        <Tooltip>
          <TooltipTrigger
            render={
              <ToolbarButton
                render={
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    className="pointer-coarse:size-8 rounded-full before:rounded-full"
                    aria-label={replyLabel}
                    onMouseDown={(event) => {
                      if (event.button === 0) event.preventDefault();
                    }}
                    onClick={onReply}
                  />
                }
              />
            }
          >
            <CornerDownLeftIcon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipPopup>{replyTooltip}</TooltipPopup>
        </Tooltip>
      )}
      {menuChildren && (
        <Menu
          open={menuOpen}
          onOpenChange={(open, details) => {
            setMenuDismissedOutside(
              details.reason === "outside-press" ||
                details.reason === "focus-out",
            );
            setMenuOpen(open);
          }}
        >
          <Tooltip>
            <TooltipTrigger
              render={
                <ToolbarButton
                  render={
                    <MenuTrigger
                      ref={menuTriggerRef}
                      render={
                        <Button
                          size="icon-xs"
                          variant="ghost"
                          className="pointer-coarse:size-8 rounded-full before:rounded-full"
                          aria-label={moreLabel}
                          data-message-actions=""
                        />
                      }
                    />
                  }
                />
              }
            >
              <EllipsisIcon aria-hidden="true" />
            </TooltipTrigger>
            <TooltipPopup>{moreTooltip}</TooltipPopup>
          </Tooltip>
          <MenuPopup
            anchor={toolbarRef}
            align={side === "outgoing" ? "start" : "end"}
            finalFocus={menuDismissedOutside ? false : menuFinalFocus}
          >
            {menuChildren}
          </MenuPopup>
        </Menu>
      )}
    </Toolbar>
  );
}
`;export{e as default};