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
import type { ComponentProps, ReactElement, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ChatMemberEntry = {
  id: string;
  name: ReactNode;
  avatar?: ReactNode;
  badges?: ReactNode;
  action?: ReactNode;
  dimmed?: boolean;
};

export type ChatMemberListProps = ComponentProps<"ul"> & {
  members: readonly ChatMemberEntry[];
};

export function ChatMemberList({
  members,
  className,
  ...props
}: ChatMemberListProps): ReactElement {
  return (
    <ul
      data-slot="chat-member-list"
      className={cn("m-0 flex list-none flex-col gap-2 p-0", className)}
      {...props}
    >
      {members.map((member) => (
        <li key={member.id} className="flex min-w-0 items-center gap-3">
          {member.avatar}
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-1.5 gap-y-1">
            <span
              className={cn(
                "truncate text-sm",
                member.dimmed ? "text-muted-foreground" : "font-medium",
              )}
            >
              {member.name}
            </span>
            {member.badges}
          </div>
          {member.action}
        </li>
      ))}
    </ul>
  );
}

export type ChatMemberSectionProps = ChatMemberListProps & {
  label: string;
  heading?: ReactNode;
};

export function ChatMemberSection({
  label,
  heading,
  members,
  ...props
}: ChatMemberSectionProps): ReactElement | null {
  if (!members.length) return null;
  return (
    <section aria-label={label} className="flex flex-col gap-4">
      {heading && (
        <h3 className="m-0 flex items-center gap-2 font-medium text-muted-foreground text-xs">
          {heading}
        </h3>
      )}
      <ChatMemberList members={members} {...props} />
    </section>
  );
}
`;export{e as default};