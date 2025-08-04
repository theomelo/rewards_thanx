import React from "react";
import { describe, it, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { SidebarProvider } from "@javascript/components/ui/sidebar";
import {
  SideMenu,
  navigationItems
} from "@javascript/components/SideMenu";

describe("SideMenu", () => {
  beforeEach(() => {
    render(
      <SidebarProvider>
        <SideMenu />
      </SidebarProvider>
    )
  });

  it.each(navigationItems)("renders $title navigation item", (navItem) => {
    const menuItem = screen.getByTestId(`navigation-menu__${navItem.title.toLowerCase()}`);
    expect(menuItem).toBeInTheDocument();
  });
});

