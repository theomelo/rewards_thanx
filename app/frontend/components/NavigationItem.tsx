import React from "react";
import {
  SidebarMenuButton,
  SidebarMenuItem
} from "@javascript/components/ui/sidebar";
import { IconProps } from "@tabler/icons-react";

type SidebarItemProps = {
  item: {
    title: string
    url: string
    icon: React.ComponentType<IconProps>
  }
}

export function NavigationItem({ item }: SidebarItemProps) {
  const Icon = item.icon;
  const dataTestTitle = `navigation-menu__${item.title.toLowerCase()}`;

  return (
    <SidebarMenuItem key={item.title} data-testid={dataTestTitle} >
      <SidebarMenuButton
        asChild
        className="data-[slot=sidebar-menu-button]:!p-1.5"
      >
        <a
          href={item.url}
          className="text-base font-semibold flex items-center gap-2"
          data-sg-visit
        >
          <Icon size={20} />
          {item.title}
        </a>
      </SidebarMenuButton>
    </SidebarMenuItem >
  )
};
