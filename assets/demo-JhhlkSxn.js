var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/activity-feed.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { ActivityFeed } from "./easy-activity-feed";

export default function Demo() {
return (
        <div className="w-full">
          <ActivityFeed
            events={[
              {
                id: 'evt-1',
                type: 'deploy',
                status: 'success',
                title: 'Production release v2.4.0 verified',
                timestamp: '2 mins ago',
                duration: '380ms',
                traceId: 'trc_98fa20',
                description: 'All 32 edge clusters updated. Zero errors encountered.',
                actor: { name: 'CI Pipeline', email: 'ci@easyui.dev' },
                payload: { version: '2.4.0', sha: '8f3b2a', regions: ['iad1', 'sfo1', 'fra1'] },
              },
              {
                id: 'evt-2',
                type: 'security',
                status: 'warning',
                title: 'Token rotation required for API key',
                timestamp: '14 mins ago',
                duration: '12ms',
                traceId: 'trc_77b31c',
                description: 'Secret key has exceeded 90-day recommended rotation window.',
                actor: { name: 'Security Guard' },
                payload: { keyId: 'key_prod_8819', ageDays: 92, action: 'notify' },
              },
              {
                id: 'evt-3',
                type: 'api',
                status: 'success',
                title: 'POST /v1/chat/completions 200 OK',
                timestamp: '28 mins ago',
                duration: '22ms',
                traceId: 'trc_55e10a',
                description: 'Streaming token generation handled with 0.12s first-byte latency.',
                actor: { name: 'External Client' },
                payload: { model: 'easy-4o', promptTokens: 140, completionTokens: 420 },
              },
            ]}
            enableLiveSimulation={true}
          />
        </div>
      );
}
`;export{e as default};