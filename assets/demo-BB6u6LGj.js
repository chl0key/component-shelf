var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/split-button.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import React from 'react';
import { SplitButton } from "./easy-split-button";

export const SplitButtonShowcase: React.FC = () => {
  return (
    <div className="py-12 flex flex-wrap items-center justify-center gap-4 w-full max-w-xl mx-auto">
      {/* Primary Split Button */}
      <SplitButton
        label="Deploy"
        variant="primary"
        size="md"
        options={[
          { value: 'preview', label: 'Deploy Preview' },
          { value: 'staging', label: 'Deploy Staging' },
          { value: 'rollback', label: 'Rollback Build' },
        ]}
      />

      {/* Secondary Split Button */}
      <SplitButton
        label="Save Draft"
        variant="secondary"
        size="md"
        options={[
          { value: 'publish', label: 'Publish now' },
          { value: 'schedule', label: 'Schedule post' },
          { value: 'export', label: 'Export JSON' },
        ]}
      />

      {/* Danger Split Button */}
      <SplitButton
        label="Delete"
        variant="danger"
        size="md"
        options={[
          { value: 'archive', label: 'Archive instead' },
          { value: 'purge', label: 'Hard purge' },
        ]}
      />
    </div>
  );
};

export default SplitButtonShowcase;
`;export{e as default};