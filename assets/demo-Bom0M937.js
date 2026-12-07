var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/dialog.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
// Adapted for Chloe's component shelf: this demo is SmoothUI's docs example for the component, imports pointed at this folder, registry/smooth-lib and sibling smooth-* folders, wrapped in .smooth-scope as the default export; SmoothUI theme colour classes now read var(--color-NAME) with a light fallback, and focus-ring, overlay-surface and state-transition became smooth-* classes.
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

import Dialog, {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
} from "./smooth-dialog";
import SmoothButton from "../smooth-button/smooth-button";
import { useState } from "react";

const DialogScene = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-center p-8">
      <SmoothButton onClick={() => setOpen(true)} variant="candy">
        Edit profile
      </SmoothButton>

      <Dialog
        description="Update your public profile details."
        footer={
          <SmoothButton onClick={() => setOpen(false)} variant="candy">
            Save
          </SmoothButton>
        }
        onOpenChange={setOpen}
        open={open}
        title="Edit profile"
      >
        <p className="text-muted-foreground text-sm">
          Changes apply to your workspace profile and public bio.
        </p>
      </Dialog>
    </div>
  );
};

const AlertDialogScene = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-center p-8">
      <SmoothButton onClick={() => setOpen(true)} variant="outline">
        Delete account
      </SmoothButton>

      <AlertDialog
        description="This permanently deletes your account and all workspace data."
        footer={
          <>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction className="bg-gradient-to-b from-[var(--color-brand,oklch(0.72_0.2_352.53))] to-[var(--color-brand-secondary,oklch(0.66_0.21_354.31))] text-white hover:from-[var(--color-brand-secondary,oklch(0.66_0.21_354.31))] hover:to-[var(--color-brand-secondary,oklch(0.66_0.21_354.31))]">
              Delete
            </AlertDialogAction>
          </>
        }
        onOpenChange={setOpen}
        open={open}
        title="Delete account?"
      />
    </div>
  );
};

export const demoScenes = {
  "Alert Dialog": AlertDialogScene,
  Dialog: DialogScene,
  Features: DialogScene,
};

function DialogDemo() {
  return <DialogScene />;
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <DialogDemo />
    </div>
  );
}
`;export{e as default};