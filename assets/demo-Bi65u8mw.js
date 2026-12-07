var e=`// From Diorama UI (https://github.com/bydiorama/ui/blob/main/apps/site/src/examples/thumbnail.tsx), MIT. Copyright (c) 2026 Diorama (bydiorama).
// Adapted for Chloe's component shelf: wrapped in a .diorama-scope element so the scoped Diorama styles apply; imports point at the shelf copies; the site's /media/gradient.svg placeholder is drawn inline as a data URI.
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

import { useState } from "react";
import { Thumbnail } from "../diorama-thumbnail/diorama-thumbnail";
import { Button } from "../diorama-button/diorama-button";

const GRADIENT =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FDFCFB"/><stop offset="1" stop-color="#9EDBF3"/></linearGradient></defs><rect width="800" height="600" fill="url(#g)"/></svg>',
  );

export default function Demo() {
  const [hasImage, setHasImage] = useState(true);
  return (
    <div className="diorama-scope">
      {hasImage ? (
        <Thumbnail src={GRADIENT} alt="A gradient placeholder" onRemove={() => setHasImage(false)} removeLabel="Remove image" />
      ) : (
        <Button variant="outline" onClick={() => setHasImage(true)}>
          Restore image
        </Button>
      )}
    </div>
  );
}
`;export{e as default};