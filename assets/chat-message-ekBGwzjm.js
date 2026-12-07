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
import type { ReactElement, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { ChatBubbleReactions } from "./chat-bubble";
import {
  ChatMessageBubble,
  type ChatMessageBubbleProps,
} from "./chat-message-bubble";
import {
  ChatMessageAvatar,
  ChatMessageContent,
  ChatMessageFooter,
  ChatMessageHeader,
  ChatMessageLayout,
  type ChatMessageLayoutProps,
} from "./chat-message-layout";
import { ChatMessageText } from "./chat-message-text";

type ChatMessageAnimationProps = Pick<
  ChatMessageBubbleProps,
  "animateEntrance" | "highlighted" | "onAnimationComplete"
>;

export type ChatMessageProps = Omit<
  ChatMessageLayoutProps,
  "align" | "children"
> &
  ChatMessageAnimationProps & {
    side: "incoming" | "outgoing";
    author?: ReactNode;
    avatar?: ReactNode;
    grouped?: boolean;
    lifted?: boolean;
    children: ReactNode;
    actions?: ReactNode;
    reactions?: ReactNode;
    footer?: ReactNode;
    bubble?: boolean;
    bubbleProps?: Omit<
      ChatMessageBubbleProps,
      "side" | "firstInGroup" | "children" | keyof ChatMessageAnimationProps
    >;
  };

export function ChatMessage({
  side,
  author,
  avatar,
  grouped = false,
  lifted = false,
  children,
  actions,
  reactions,
  footer,
  bubble = true,
  bubbleProps,
  animateEntrance,
  highlighted,
  onAnimationComplete,
  ...props
}: ChatMessageProps): ReactElement {
  const own = side === "outgoing";
  return (
    <ChatMessageLayout align={own ? "end" : "start"} {...props}>
      {!own && !grouped && author && (
        <ChatMessageHeader className={lifted ? "invisible" : undefined}>
          {author}
        </ChatMessageHeader>
      )}
      {!own && avatar && (
        <ChatMessageAvatar className={lifted ? "invisible" : undefined}>
          {!grouped && avatar}
        </ChatMessageAvatar>
      )}
      <ChatMessageContent>
        {bubble ? (
          <div
            className={cn(
              "flex w-full min-w-0 items-center gap-2",
              own && "flex-row-reverse",
            )}
          >
            <div className="relative min-w-0 max-w-[83%] shrink">
              <ChatMessageBubble
                {...bubbleProps}
                side={side}
                firstInGroup={!grouped}
                animateEntrance={animateEntrance}
                highlighted={highlighted}
                onAnimationComplete={onAnimationComplete}
                className={cn(lifted && "invisible", bubbleProps?.className)}
              >
                {typeof children === "string" ? (
                  <ChatMessageText text={children} />
                ) : (
                  children
                )}
              </ChatMessageBubble>
            </div>
            {actions}
          </div>
        ) : (
          children
        )}
        {reactions && <ChatBubbleReactions>{reactions}</ChatBubbleReactions>}
        {footer && <ChatMessageFooter>{footer}</ChatMessageFooter>}
      </ChatMessageContent>
    </ChatMessageLayout>
  );
}
`;export{e as default};