var e=`// From Origin UI (https://coss.com/origin/timeline), MIT. Copyright (c) 2025 coss.com and Origin UI.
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
import {
  BookOpenIcon,
  type LucideIcon,
  MessageCircleIcon,
  PencilIcon,
  PlusIcon,
} from "lucide-react";
import {
  Timeline,
  TimelineContent,
  TimelineItem,
} from "../origin-timeline/origin-timeline";

const items: {
  id: number;
  user: string;
  image: string;
  action: ActionType;
  date: Date;
}[] = [
  {
    action: "post",
    date: new Date(Date.now() - 59000), // 59 seconds ago
    id: 1,
    image: "https://coss.com/origin/avatar-40-02.jpg",
    user: "Matt",
  },
  {
    action: "reply",
    date: new Date(Date.now() - 180000), // 3 minutes ago
    id: 2,
    image: "https://coss.com/origin/avatar-40-02.jpg",
    user: "Matt",
  },
  {
    action: "edit",
    date: new Date(Date.now() - 300000), // 5 minutes ago
    id: 3,
    image: "https://coss.com/origin/avatar-40-02.jpg",
    user: "Matt",
  },
  {
    action: "create",
    date: new Date(Date.now() - 600000), // 10 minutes ago
    id: 4,
    image: "https://coss.com/origin/avatar-40-02.jpg",
    user: "Matt",
  },
];

type ActionType = "post" | "reply" | "edit" | "create";

function getActionIcon(action: ActionType): LucideIcon {
  const icons: Record<ActionType, LucideIcon> = {
    create: PlusIcon,
    edit: PencilIcon,
    post: BookOpenIcon,
    reply: MessageCircleIcon,
  };
  return icons[action];
}

function getActionText(action: ActionType): string {
  const texts: Record<ActionType, string> = {
    create: "created a new project",
    edit: "edited a post",
    post: "wrote a new post",
    reply: "replied to a comment",
  };
  return texts[action];
}

function getRelativeTimeString(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diffInSeconds < 60) {
    return \`\${diffInSeconds} seconds ago\`;
  }
  if (diffInSeconds < 3600) {
    const minutes = Math.floor(diffInSeconds / 60);
    return \`\${minutes} \${minutes === 1 ? "minute" : "minutes"} ago\`;
  }
  if (diffInSeconds < 86400) {
    const hours = Math.floor(diffInSeconds / 3600);
    return \`\${hours} \${hours === 1 ? "hour" : "hours"} ago\`;
  }
  const days = Math.floor(diffInSeconds / 86400);
  return \`\${days} \${days === 1 ? "day" : "days"} ago\`;
}

export default function Component() {
  return (
    <div className="space-y-3">
      <div className="font-medium text-muted-foreground text-xs">Activity</div>
      <Timeline>
        {items.map((item) => {
          const ActionIcon = getActionIcon(item.action);
          return (
            <TimelineItem
              className="m-0! flex-row items-center gap-3 py-2.5!"
              key={item.id}
              step={item.id}
            >
              <ActionIcon className="text-muted-foreground/80" size={16} />
              <img
                alt={item.user}
                className="size-6 rounded-full"
                src={item.image}
              />
              <TimelineContent className="text-foreground">
                <a className="font-medium hover:underline" href="#">
                  {item.user}
                </a>
                <span className="font-normal">
                  {" "}
                  {getActionText(item.action)}{" "}
                  <a className="hover:underline" href="#">
                    {getRelativeTimeString(item.date)}
                  </a>
                </span>
              </TimelineContent>
            </TimelineItem>
          );
        })}
      </Timeline>
    </div>
  );
}
`;export{e as default};