var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/sections/NewComponentsShowcase.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import React, { useState } from 'react';
import { Chat, type ChatMessageItem, type ChatConversationThread } from "./easy-chat";

// =============================================================================
// 3. CHAT LIVE SHOWCASE
// =============================================================================

const INITIAL_CHAT_MESSAGES: ChatMessageItem[] = [
  {
    id: 'msg-1',
    role: 'user',
    content: 'Can you show me how to compose an accessible data table in EasyUI?',
    author: 'Alex',
    timestamp: '10:41 AM',
    status: 'delivered',
  },
  {
    id: 'msg-2',
    role: 'assistant',
    content: \`Certainly! EasyUI provides a fully compound \\\`<DataTable>\\\` component with sorting, searching, selection, and responsive pagination:

\\\`\\\`\\\`tsx
<DataTable data={users} columns={columns}>
  <DataTableToolbar title="Team Directory" />
  <DataTableFilters />
  <DataTableContent />
  <DataTablePagination />
</DataTable>
\\\`\\\`\\\`

It adheres to strict monochromatic styling and supports full keyboard navigation out of the box.\`,
    author: 'EasyAI Assistant',
    timestamp: '10:42 AM',
    status: 'delivered',
  },
];

const INITIAL_THREADS: ChatConversationThread[] = [
  { id: 't-1', title: 'Data Table Architecture', timestamp: '10:40 AM', group: 'Today' },
  { id: 't-2', title: 'Framer Motion Spring Tokens', timestamp: 'Yesterday', group: 'Yesterday' },
  { id: 't-3', title: 'Accessibility (WCAG) Audit', timestamp: '2 days ago', group: 'Previous' },
];

const ChatLiveShowcase: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessageItem[]>(INITIAL_CHAT_MESSAGES);
  const [threads, setThreads] = useState<ChatConversationThread[]>(INITIAL_THREADS);
  const [activeThreadId, setActiveThreadId] = useState('t-1');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSendMessage = (text: string, attachments?: any[]) => {
    const userMsg: ChatMessageItem = {
      id: \`msg-\${Date.now()}\`,
      role: 'user',
      content: text,
      author: 'You',
      timestamp: 'Just now',
      status: 'sent',
      attachments: attachments?.map((a) => ({ id: a.id, name: a.name, size: a.size, type: a.type })),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsGenerating(true);

    // Simulate realistic AI reply
    setTimeout(() => {
      const botMsg: ChatMessageItem = {
        id: \`msg-\${Date.now() + 1}\`,
        role: 'assistant',
        content: \`Acknowledged! I received your instruction regarding: "\${text.slice(0, 40)}\${text.length > 40 ? '...' : ''}". The EasyUI component library has synchronized these updates with zero breaking changes.\`,
        author: 'EasyAI Assistant',
        timestamp: 'Just now',
        status: 'delivered',
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsGenerating(false);
    }, 1200);
  };

  const handleNewChat = () => {
    const newThreadId = \`t-\${Date.now()}\`;
    const newThread: ChatConversationThread = {
      id: newThreadId,
      title: 'New Conversation',
      timestamp: 'Just now',
      group: 'Today',
    };
    setThreads((prev) => [newThread, ...prev]);
    setActiveThreadId(newThreadId);
    setMessages([
      {
        id: \`welcome-\${Date.now()}\`,
        role: 'assistant',
        content: 'Hello! I am your EasyUI assistant. How can I assist you with your component design today?',
        timestamp: 'Just now',
      },
    ]);
  };

  return (
    <div className="w-full max-w-4xl mx-auto py-1 sm:py-0">
      <Chat
        messages={messages}
        onSendMessage={handleSendMessage}
        isGenerating={isGenerating}
        threads={threads}
        activeThreadId={activeThreadId}
        onSelectThread={(id) => setActiveThreadId(id)}
        onNewChat={handleNewChat}
        onClearChat={() => setMessages([])}
      />
    </div>
  );
};

export default ChatLiveShowcase;
`;export{e as default};