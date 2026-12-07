var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/figma-comment.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export.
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

import FigmaComment from "./smooth-figma-comment";
import { getImageKitUrl } from "../smooth-lib/smoothui-data/index";
import { somePeople } from "../smooth-lib/smoothui-data/people";

const [PERSON] = somePeople(1, 11);

function FigmaCommentDemo() {
  return (
    <div className="flex min-h-[200px] flex-col items-center justify-center gap-8 p-8">
      <FigmaComment
        authorName={PERSON.name}
        avatarAlt={PERSON.name}
        avatarUrl={getImageKitUrl(\`\${PERSON.avatar}\`, {
          format: "auto",
          height: 48,
          quality: 85,
          width: 48,
        })}
        message="What happens if we adjust this to handle a light and dark mode? I'm not sure if we're ready to handle..."
        timestamp="Just now"
        width={200}
      />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <FigmaCommentDemo />
    </div>
  );
}
`;export{e as default};