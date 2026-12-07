var e=`// From RareUI (https://github.com/Codewithswappy/rareui/blob/main/components/rareui/PremiumButton/PremiumButton.tsx), MIT. Copyright (c) 2025 Swapnil Kalambe (RareUI).
// Adapted for Chloe's component shelf: label made a children prop, button props passed through, empty comment classes removed.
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

import type React from "react";
import { cn } from "@/lib/utils";

interface PremiumButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children?: React.ReactNode;
}

export const PremiumButton = ({ children = "Premium", className, ...props }: PremiumButtonProps) => {
  return (
    <button
      className={cn(
        "group flex w-fit cursor-pointer items-center gap-[0.4rem] rounded-[30px] border-none bg-[linear-gradient(15deg,#ddff00,#b8d100,#93a300,#6e7500,#ddff00,#b8d100,#93a300,#6e7500)] bg-size-[300%] bg-left px-10 py-[1.2em] font-bold text-black shadow-[0_30px_10px_-20px_rgba(221,255,0,0.2)] transition-[background,color] duration-300 ease-out [text-shadow:2px_2px_3px_rgba(221,255,0,0.3)] hover:bg-size-[320%] hover:bg-right",
        className
      )}
      {...props}
    >
      <svg
        viewBox="0 0 36 24"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[23px] fill-black transition-all duration-300 ease-out"
        aria-hidden="true"
      >
        <path d="m18 0 8 12 10-8-4 20H4L0 4l10 8 8-12z"></path>
      </svg>
      {children}
    </button>
  );
};

export default PremiumButton;
`;export{e as default};