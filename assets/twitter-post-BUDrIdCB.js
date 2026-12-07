var e=`"use client";

// From Opensource UI (https://github.com/bidyut10/opensourceui/blob/main/components/socials/twitter-post-card.tsx), MIT. Copyright (c) 2026 Bidyut Kundu.
// Adapted for Chloe's component shelf: cn import pointed at @/lib/utils, next/image swapped for img, sample photos load from the MIT repo on raw.githubusercontent.com.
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
  type ComponentPropsWithoutRef,
  type ReactNode,
} from "react";

import { cn } from "@/lib/utils";
import {
  Bookmark,
  MessageCircle,
  Ellipsis,
  Heart,
  Repeat,
  Share,
} from "lucide-react";

export type TwitterPostCardProps = Readonly<
  {
    username?: string;
    handle?: string;
    timestamp?: string;
    content?: string;
    hashtags?: string;
    comments?: number;
    reposts?: number;
    likes?: number;
    avatar?: string;
    avatarAlt?: string;
    menuIcon?: ReactNode;
    commentIcon?: ReactNode;
    repostIcon?: ReactNode;
    likeIcon?: ReactNode;
    bookmarkIcon?: ReactNode;
    shareIcon?: ReactNode;
    onComment?: () => void;
    onRepost?: () => void;
    onLike?: () => void;
    onBookmark?: () => void;
    onShare?: () => void;
  } & ComponentPropsWithoutRef<"div">
>;

// Production-ready Twitter Post component — styled with Tailwind CSS.
export const TwitterPostCard = forwardRef<HTMLDivElement, TwitterPostCardProps>(
  (
    {
      className,
      username = "Bidyut Kundu",
      handle = "@bidyut10",
      timestamp = "2h",
      content = "Building the future of UI with minimalist design and performance-first components. Obsessed with the little details.",
      hashtags = "#WebDev #Design",
      comments = 12,
      reposts = 38,
      likes = 450,
      avatar = "https://raw.githubusercontent.com/bidyut10/opensourceui/0c423c529a2e9ec6fbe795982b64ac7cb665f38b/public/profile-picture.png",
      avatarAlt = "User avatar",
      menuIcon,
      commentIcon,
      repostIcon,
      likeIcon,
      bookmarkIcon,
      shareIcon,
      onComment,
      onRepost,
      onLike,
      onBookmark,
      onShare,
      ...props
    },
    ref,
  ) => {
    return (
      <div
        ref={ref}
        data-slot="twitter-post-card"
        className={cn(
          "max-w-96 rounded-2xl border border-neutral-100 bg-white p-5 font-sans shadow-lg",
          className,
        )}
        {...props}
      >
        <div data-slot="twitter-post-card-header" className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-800">
            <img
              src={avatar}
              alt={avatarAlt}
              width={32}
              height={32}
              className="w-8"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap items-center gap-1">
                <span
                  title={username}
                  className="text-sm font-bold text-neutral-900"
                >
                  {username}
                </span>

                <span title={handle} className="text-xs text-neutral-400">
                  {handle} · {timestamp}
                </span>
              </div>

              <div className="shrink-0 text-neutral-400">
                {menuIcon ?? <Ellipsis className="h-4 w-4" />}
              </div>
            </div>

            <p
              data-slot="twitter-post-card-content"
              className="mt-2 text-sm leading-relaxed text-neutral-800"
            >
              {content} <span className="text-sky-500">{hashtags}</span>
            </p>

            <div
              data-slot="twitter-post-card-actions"
              className="mt-4 flex max-w-xs justify-between text-neutral-400"
            >
              <button
                type="button"
                aria-label={\`Comment on post from \${username}\`}
                onClick={onComment}
                className="flex cursor-pointer items-center gap-1 transition-colors hover:text-sky-500"
              >
                {commentIcon ?? <MessageCircle size={14} />}
                <span className="text-xs">{comments.toLocaleString()}</span>
              </button>

              <button
                type="button"
                aria-label={\`Repost post from \${username}\`}
                onClick={onRepost}
                className="flex cursor-pointer items-center gap-1 transition-colors hover:text-emerald-500"
              >
                {repostIcon ?? <Repeat size={16} />}
                <span className="text-xs">{reposts.toLocaleString()}</span>
              </button>

              <button
                type="button"
                aria-label={\`Like post from \${username}\`}
                onClick={onLike}
                className="flex cursor-pointer items-center gap-1 transition-colors hover:text-rose-500"
              >
                {likeIcon ?? <Heart size={15} />}
                <span className="text-xs">{likes.toLocaleString()}</span>
              </button>

              <button
                type="button"
                aria-label={\`Save post from \${username}\`}
                onClick={onBookmark}
                className="flex cursor-pointer items-center gap-1 transition-colors hover:text-sky-500"
              >
                {bookmarkIcon ?? <Bookmark size={15} />}
              </button>

              <button
                type="button"
                aria-label={\`Share post from \${username}\`}
                onClick={onShare}
                className="flex cursor-pointer items-center gap-1 transition-colors hover:text-sky-500"
              >
                {shareIcon ?? <Share size={14} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  },
);

TwitterPostCard.displayName = "TwitterPostCard";
`;export{e as default};