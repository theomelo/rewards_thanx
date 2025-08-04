import React from "react";
import { NavigationItem } from "@javascript/components";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu
} from "@javascript/components/ui/sidebar";
import {
  IconHistory,
  IconHome
} from "@tabler/icons-react";

export const navigationItems = [
  {
    title: "Home",
    url: "/",
    icon: IconHome
  },
  {
    title: "History",
    url: "/user_rewards_transactions",
    icon: IconHistory
  }
];

export function SideMenu({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map(item => (
                <NavigationItem key={item.title} item={item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}
