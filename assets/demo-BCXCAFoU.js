var e=`"use client";

// From SmoothUI (https://github.com/educlopez/smoothui/blob/main/apps/docs/examples/user-account-avatar.tsx), MIT. Copyright (c) 2024 Eduardo Calvo.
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

import UserAccountAvatar, {
  type Order,
  type UserData,
} from "./smooth-user-account-avatar";
import { getImageKitUrl } from "../smooth-lib/smoothui-data/index";
import { somePeople } from "../smooth-lib/smoothui-data/people";
import { useEffect, useState } from "react";

const [PERSON] = somePeople(1, 7);

const demoUser: UserData = {
  avatar: getImageKitUrl(\`\${PERSON.avatar}\`, {
    format: "auto",
    height: 96,
    quality: 85,
    width: 96,
  }),
  email: PERSON.email,
  name: PERSON.name,
};

const demoOrders: Order[] = [
  { date: "2024-06-01", id: "ORD100", progress: 100, status: "delivered" },
  { date: "2024-06-10", id: "ORD101", progress: 60, status: "shipped" },
];

const UserAccountAvatarDemo = () => {
  const [user, setUser] = useState<UserData>(demoUser);
  const [orders] = useState<Order[]>(demoOrders);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  return (
    <>
      {notification ? (
        <div className="absolute top-4 right-4 z-50 rounded-lg border bg-background px-4 py-2 text-sm shadow-lg">
          {notification}
        </div>
      ) : null}
      <UserAccountAvatar
        onOrderView={(orderId) => setNotification(\`View order: \${orderId}\`)}
        onProfileSave={(updated) => {
          setUser(updated);
          setNotification(\`Profile saved: \${updated.name} (\${updated.email})\`);
        }}
        orders={orders}
        user={user}
      />
    </>
  );
};

export default function Demo() {
  return (
    <div className="smooth-scope flex w-full items-center justify-center">
      <UserAccountAvatarDemo />
    </div>
  );
}
`;export{e as default};