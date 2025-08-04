import React from "react";
import {
  SideMenu,
  SiteHeader,
  Layout
} from "@javascript/components";
import {
  SidebarInset,
  SidebarProvider
} from "@javascript/components/ui/sidebar";

type MainLayoutProps = {
  children: React.ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  return (
    <Layout>
      <SidebarProvider
        style={
          {
            "--sidebar-width": "calc(var(--spacing) * 72)",
            "--header-height": "calc(var(--spacing) * 12)",
          } as React.CSSProperties
        }
      >
        <SideMenu variant="inset" />
        <SidebarInset>
          <SiteHeader />
          <section className="p-6 grid gap-4 py-4 md:gap-6 md:py-6">
            {children}
          </section>
        </SidebarInset>
      </SidebarProvider>
    </Layout>
  );
}
