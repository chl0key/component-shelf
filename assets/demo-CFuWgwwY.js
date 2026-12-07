var e=`// Demo written for the shelf.
import type { CSSProperties } from "react";
import { HomeIcon, InboxIcon, CalendarIcon, SettingsIcon } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "../coss-sidebar/coss-sidebar";

const items = [
  { icon: HomeIcon, title: "Home" },
  { icon: InboxIcon, title: "Inbox" },
  { icon: CalendarIcon, title: "Calendar" },
  { icon: SettingsIcon, title: "Settings" },
];

export default function Demo() {
  return (
    <div className="h-[420px] w-full overflow-hidden rounded-xl border [transform:translateZ(0)]">
      <SidebarProvider className="min-h-0 h-full" style={{ "--sidebar-width": "11rem" } as CSSProperties}>
        <Sidebar className="absolute h-full" collapsible="icon">
          <SidebarHeader className="px-4 pt-4 font-semibold text-sm">Acme</SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Workspace</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {items.map((item, i) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton isActive={i === 0} tooltip={item.title}>
                        <item.icon />
                        <span>{item.title}</span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
        <SidebarInset className="p-4">
          <SidebarTrigger />
          <p className="mt-4 text-muted-foreground text-sm">Click the button to fold the sidebar down to icons.</p>
        </SidebarInset>
      </SidebarProvider>
    </div>
  );
}
`;export{e as default};