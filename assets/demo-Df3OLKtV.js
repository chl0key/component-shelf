var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/gooey-menu.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { GooeyMenu } from "./easy-gooey-menu";
import { ChevronDown, UserRound } from 'lucide-react';

export default function Demo() {
  const profileOptions = ['Profile', 'Settings', 'Privacy and Security', 'Notifications', 'Log out'];
  const optionClassName = (option: string) => option === 'Log out' ? 'text-red-400 hover:text-red-300' : undefined;

  return (
    <div className="flex flex-wrap items-start justify-center gap-x-12 gap-y-8 px-6 py-10">
      <section className="w-[306px]" data-testid="gooey-menu-default-demo">
        <GooeyMenu key="default" />
      </section>

      <section className="w-[232px]" data-testid="gooey-menu-profile-demo">
        <div className="min-h-[320px]">
          <GooeyMenu
            key="profile"
            width={232}
            options={profileOptions}
            optionClassName={optionClassName}
            triggerLabel="Open profile menu"
            triggerClassName="justify-center text-white"
            triggerStyle={{ width: 44, height: 44, padding: 0, borderRadius: '50%' }}
            trigger={
              <span aria-hidden="true" className="flex h-full w-full items-center justify-center rounded-full bg-black dark:bg-[#0E0E0E]">
                <UserRound size={24} />
              </span>
            }
          />
        </div>
      </section>

      <section className="w-[232px]" data-testid="gooey-menu-compact-demo">
        <div className="flex min-h-[320px] justify-end">
          <GooeyMenu
            key="compact"
            width={232}
            align="end"
            options={profileOptions}
            optionClassName={optionClassName}
            triggerLabel="Open account menu"
            triggerStyle={{ width: 156, height: 44, borderRadius: 12, padding: '0 12px' }}
            trigger={
              <span className="flex w-full items-center justify-between gap-2 text-sm text-white">
                <UserRound size={18} aria-hidden="true" />
                My account
                <ChevronDown size={16} aria-hidden="true" />
              </span>
            }
          />
        </div>
      </section>
    </div>
  );
}
`;export{e as default};