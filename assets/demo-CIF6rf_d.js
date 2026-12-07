var e=`"use client";

// From shadcn/ui (https://ui.shadcn.com/docs/components/card), MIT. Copyright (c) 2023 shadcn.
// Adapted for Chloe's component shelf: a short demo written for the shelf, based on the shadcn/ui docs example.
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

import { Button } from "../shadcn-button/shadcn-button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "./shadcn-card"

export default function Demo() {
  return (
    <Card className="w-72"><CardHeader><CardTitle>Create project</CardTitle><CardDescription>Deploy your new project in one click.</CardDescription></CardHeader><CardContent className="text-sm text-muted-foreground">Cards group related content and actions.</CardContent><CardFooter className="justify-end gap-2"><Button variant="outline">Cancel</Button><Button>Deploy</Button></CardFooter></Card>
  )
}
`;export{e as default};