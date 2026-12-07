var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demo-shared.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
// Adapted for Chloe's component shelf: demo data copied next to the demo; imports point at shelf folders.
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

import { Folder, Home, Inbox, Settings, Users } from 'lucide-react';
import type { SidebarSection } from "../easy-sidebar/easy-sidebar";

export const AVATAR_STACK_DEMO_ITEMS = [
  { id: 1, src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80', name: 'Elena Rostova', alt: 'Elena' },
  { id: 2, src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80', name: 'Marcus Chen', alt: 'Marcus' },
  { id: 3, src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80', name: 'Sarah Miller', alt: 'Sarah' },
  { id: 4, src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80', name: 'David Kim', alt: 'David' },
  { id: 5, src: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80', name: 'Aria Taylor', alt: 'Aria' },
  { id: 6, src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80', name: 'James Wilson', alt: 'James' },
];

export const SIDEBAR_DEMO_SECTIONS: SidebarSection[] = [
  {
    items: [
      { id: 'home', label: 'Home', icon: <Home /> },
      { id: 'inbox', label: 'Inbox', icon: <Inbox />, badge: 4 },
    ],
  },
  {
    title: 'Workspace',
    items: [
      {
        id: 'projects',
        label: 'Projects',
        icon: <Folder />,
        children: [
          { id: 'projects-active', label: 'Active', badge: 12 },
          { id: 'projects-archived', label: 'Archived' },
        ],
      },
      { id: 'team', label: 'Team', icon: <Users /> },
      { id: 'settings', label: 'Settings', icon: <Settings /> },
    ],
  },
];

export const COMBOBOX_DEMO_OPTIONS = [
  { value: 'next', label: 'Next.js', description: 'React framework' },
  { value: 'remix', label: 'Remix', description: 'Web standards' },
  { value: 'astro', label: 'Astro', description: 'Content sites', keywords: ['islands'] },
  { value: 'vite', label: 'Vite', description: 'Dev server', disabled: true },
  { value: 'svelte', label: 'SvelteKit', description: 'Compiler-based' },
];
`;export{e as default};