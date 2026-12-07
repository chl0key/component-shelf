var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/notification-bell.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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
import { NotificationBell } from "./easy-notification-bell";

export const NotificationBellShowcase: React.FC = () => {
  const [notifications, setNotifications] = useState([
    { id: '1', message: 'Edge worker deployed to global clusters.', timestamp: 'Just now', read: false },
    { id: '2', message: 'Memory consumption decreased by 14.8%.', timestamp: '12m ago', read: false },
    { id: '3', message: 'Database backup verified successfully.', timestamp: '1h ago', read: true },
  ]);

  const addNotification = () => {
    const newId = String(Date.now());
    setNotifications((prev) => [
      { id: newId, message: \`New telemetry event emitted (#\${newId.slice(-4)})\`, timestamp: 'Just now', read: false },
      ...prev,
    ]);
  };

  const handleMarkRead = (id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="py-8 sm:py-12 flex flex-col items-center justify-center gap-6 w-full px-2">
      <div className="p-4 sm:p-8 rounded-2xl bg-[#0E0E0E] border border-[#1F1F1F] flex flex-col items-center gap-6 shadow-md w-full max-w-sm relative">
        <NotificationBell
          notifications={notifications}
          onMarkAsRead={handleMarkRead}
          onMarkAllAsRead={handleMarkAllRead}
        />
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={addNotification}
            className="px-3 py-1.5 rounded-lg bg-[#141414] hover:bg-[#0E0E0E] border border-[#1F1F1F] hover:border-[#4A4A4A] text-xs font-medium text-white transition-colors cursor-pointer"
          >
            + Trigger Alert (Shake Test)
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotificationBellShowcase;
`;export{e as default};