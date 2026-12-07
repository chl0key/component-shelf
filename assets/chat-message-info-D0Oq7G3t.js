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
import { type ChatMemberEntry, ChatMemberSection } from "./chat-members";
import { ChatMessageFooter } from "./chat-message-layout";

export type ChatMessageInfoProps = {
  message: ReactNode;
  metadata: ReactNode;
  groups: readonly {
    id: string;
    label: string;
    icon?: ReactNode;
    members: readonly ChatMemberEntry[];
  }[];
};

export function ChatMessageInfo({
  message,
  metadata,
  groups,
}: ChatMessageInfoProps): ReactElement {
  return (
    <div data-slot="chat-message-info">
      <div className="mb-7 flex flex-col items-end gap-1">
        <div className="w-fit min-w-0 max-w-[83%]">{message}</div>
        <ChatMessageFooter>{metadata}</ChatMessageFooter>
      </div>
      <div className="flex flex-col gap-7">
        {groups.map((group) => (
          <ChatMemberSection
            key={group.id}
            label={group.label}
            heading={
              <>
                {group.icon}
                {group.label}
              </>
            }
            members={group.members}
          />
        ))}
      </div>
    </div>
  );
}
`;export{e as default};