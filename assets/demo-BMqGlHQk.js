var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/auth-form.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import type {
  AuthFormMode,
  AuthFormStatus,
  AuthFormValues,
} from "./smooth-auth-form";
import AuthForm from "./smooth-auth-form";
// lucide 1.x dropped brand logos, so plain icons stand in for Google and GitHub.
import { GitBranch, Globe } from "lucide-react";
import { useState } from "react";

const SUBMIT_DELAY_MS = 1200;

function AuthFormDemo() {
  const [mode, setMode] = useState<AuthFormMode>("sign-in");
  const [status, setStatus] = useState<AuthFormStatus>("idle");
  const [error, setError] = useState<string | undefined>(undefined);

  const handleModeChange = (nextMode: AuthFormMode) => {
    setMode(nextMode);
    setStatus("idle");
    setError(undefined);
  };

  const handleSubmit = (values: AuthFormValues) => {
    setStatus("submitting");
    setError(undefined);

    setTimeout(() => {
      if (values.password.length > 0 && values.password.length < 8) {
        setStatus("error");
        setError("That password looks too short. Try again.");
        return;
      }
      setStatus("success");
    }, SUBMIT_DELAY_MS);
  };

  return (
    <div className="mx-auto flex w-full max-w-sm justify-center px-4 py-8">
      <AuthForm
        error={error}
        mode={mode}
        onModeChange={handleModeChange}
        onSubmit={handleSubmit}
        providers={[
          {
            icon: <Globe className="h-4 w-4" />,
            id: "google",
            label: "Google",
          },
          {
            icon: <GitBranch className="h-4 w-4" />,
            id: "github",
            label: "GitHub",
          },
        ]}
        showMagicLink
        status={status}
      />
    </div>
  );
}

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <AuthFormDemo />
    </div>
  );
}
`;export{e as default};