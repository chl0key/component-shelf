var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/code-snippet-deck.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: based on the upstream demo; imports point at files on this shelf, default-exported for the gallery.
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

import { CodeSnippetDeck } from "./easy-code-snippet-deck";

export default function Demo() {
return (
        <div className="w-full">
          <CodeSnippetDeck
            snippets={[
              {
                language: 'typescript',
                label: 'TypeScript',
                filename: 'client.ts',
                highlightLines: [4, 5],
                code: (p: { apiKey?: string; env?: string; stream?: boolean }) => \`import { EasyClient } from "@easyui/sdk";

// Initialize resilient client
const client = new EasyClient({
  apiKey: "\${p.apiKey || 'sk_live_9981'}",
  environment: "\${p.env || 'production'}",
  streaming: \${p.stream ? 'true' : 'false'},
});

// Stream AI generation with zero layout shift
const completion = await client.completions.create({
  model: "easy-4o",
  prompt: "Synthesize dark UI telemetry dashboard",
});\`,
              },
              {
                language: 'curl',
                label: 'cURL',
                filename: 'stream.sh',
                highlightLines: [2],
                code: (p: { apiKey?: string; env?: string; stream?: boolean }) => \`curl -X POST https://api.easyui.dev/v1/completions \\\\
  -H "Authorization: Bearer \${p.apiKey || 'sk_live_9981'}" \\\\
  -H "Content-Type: application/json" \\\\
  -d '{
  "model": "easy-4o",
  "environment": "\${p.env || 'production'}",
  "stream": \${p.stream ? 'true' : 'false'}
  }'\`,
              },
            ]}
            parameters={[
              { id: 'stream', label: 'Stream response', type: 'boolean', defaultValue: true },
              {
                id: 'env',
                label: 'Environment',
                type: 'select',
                defaultValue: 'production',
                options: ['production', 'staging', 'development'],
              },
            ]}
            defaultLanguage="typescript"
          />
        </div>
      );
}
`;export{e as default};