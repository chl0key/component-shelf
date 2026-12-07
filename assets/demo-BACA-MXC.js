var e=`"use client";
// From EasyUI (https://github.com/Surajmaurya1/easyui/blob/main/src/components/docs/detail/demos/items/form.demo.tsx), MIT. Copyright (c) 2026 Suraj Maurya.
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

import { Button } from "../easy-button/easy-button";
import { Form, FormItem, FormLabel, FormControl, FormDescription, Input, Select, Checkbox, Switch } from "./easy-form";

export default function Demo() {
return (
        <div className="py-4 max-w-md mx-auto w-full">
          <div className="p-6 rounded-2xl bg-[#0E0E0E] border border-[#1F1F1F] space-y-4">
            <div className="text-sm font-semibold text-[#FAFAFA]">Interactive Form System</div>
            <Form
              onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
                e.preventDefault();
                alert('Form submitted successfully!');
              }}
              className="space-y-4"
            >
              <FormItem>
                <FormLabel required>Project Name</FormLabel>
                <FormControl>
                  <Input defaultValue="EasyUI Studio" placeholder="Enter project name" />
                </FormControl>
                <FormDescription>Visible across your team members.</FormDescription>
              </FormItem>

              <FormItem>
                <FormLabel>Deployment Region</FormLabel>
                <FormControl>
                  <Select
                    options={[
                      { value: 'us-east', label: 'US East (N. Virginia)' },
                      { value: 'eu-central', label: 'EU Central (Frankfurt)' },
                      { value: 'ap-southeast', label: 'Asia Pacific (Tokyo)' },
                    ]}
                  />
                </FormControl>
              </FormItem>

              <div className="pt-1 space-y-3 border-t border-[#1F1F1F]">
                <Checkbox label="Enable Edge Caching" defaultChecked />
                <Switch label="Automatic TLS Certificates" defaultChecked />
              </div>

              <Button type="submit" variant="primary" fullWidth className="mt-2">
                Save Configuration
              </Button>
            </Form>
          </div>
        </div>
      );
}
`;export{e as default};