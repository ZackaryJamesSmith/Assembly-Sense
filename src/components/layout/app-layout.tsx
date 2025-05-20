"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Wrench,
  CalendarClock,
  Warehouse,
  BarChart3,
  Cpu,
  Briefcase,
  Bot,
  BrainCircuit,
  HelpCircle,
  LogOut,
} from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { LogoIcon } from "@/components/icons/logo-icon";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { ThemeToggleButton } from "@/app/app/_components/theme-toggle-button";
import type { ReactNode } from "react";

const navItems = [
  { href: "/app/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/app/predictive-maintenance", label: "Predictive Maintenance", icon: Wrench },
  { href: "/app/automated-scheduling", label: "Automated Scheduling", icon: CalendarClock },
  { href: "/app/factory-view", label: "3D Factory View", icon: Warehouse },
  { href: "/app/performance-monitoring", label: "Performance Monitoring", icon: BarChart3 },
  { href: "/app/specialized-automation", label: "Specialized Automation", icon: Cpu },
  { href: "/app/business-management", label: "Business Management", icon: Briefcase },
  { href: "/app/ai-chat", label: "AI Chat", icon: Bot },
  { href: "/app/scenario-simulator", label: "Scenario Simulator", icon: BrainCircuit },
  { href: "/app/tutorials", label: "Tutorials & Help", icon: HelpCircle },
];

// Internal component to consume SidebarContext
function AppLayoutInternal({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { open } = useSidebar();

  return (
    <div className="flex min-h-screen">
      <Sidebar collapsible="icon" className="border-r shadow-lg">
        <SidebarHeader className="p-4 flex items-center gap-3">
          <LogoIcon className="w-8 h-8 text-primary shrink-0" />
          <h1 className={`text-xl font-semibold text-primary ${open ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300 whitespace-nowrap overflow-hidden`}>
            NexusFactoryAI
          </h1>
        </SidebarHeader>
        <SidebarContent className="p-2">
          <ScrollArea className="h-[calc(100%-8rem)]"> {/* Adjust height as needed */}
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <Link href={item.href} passHref legacyBehavior>
                    <SidebarMenuButton
                      isActive={pathname === item.href || (item.href !== "/app/dashboard" && pathname.startsWith(item.href))}
                      tooltip={{ children: item.label, side: "right", className: "bg-popover text-popover-foreground" }}
                      className="justify-start"
                    >
                      <item.icon className="shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </ScrollArea>
        </SidebarContent>
        <SidebarFooter className="p-4 border-t">
          <div className={`flex items-center gap-3 ${open ? 'justify-between' : 'justify-center'} w-full`}>
            <div className={`flex items-center gap-2 ${open ? 'opacity-100' : 'opacity-0'} transition-opacity duration-300 overflow-hidden`}>
              <Avatar className="h-8 w-8 shrink-0">
                <AvatarImage src="https://placehold.co/40x40.png" alt="User Avatar" data-ai-hint="person face" />
                <AvatarFallback>U</AvatarFallback>
              </Avatar>
              <span className="text-sm font-medium truncate">User Name</span>
            </div>
            <ThemeToggleButton />
          </div>
          <SidebarSeparator className="my-2" />
          <Link href="/login" passHref legacyBehavior>
            <SidebarMenuButton
              tooltip={{ children: "Logout", side: "right", className: "bg-popover text-popover-foreground" }}
              className="w-full justify-start"
              variant="ghost"
            >
              <LogOut className="shrink-0" /> <span className="truncate">Logout</span>
            </SidebarMenuButton>
          </Link>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset className="flex-1 bg-background">
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-6 shadow-sm">
          <SidebarTrigger className="md:hidden" /> {/* Only show on mobile */}
          <div className="flex-1">
            {/* Breadcrumbs or current page title can go here */}
            <span className="font-semibold text-lg text-foreground">
              {navItems.find(item => pathname.startsWith(item.href))?.label || "NexusFactoryAI"}
            </span>
          </div>
          {/* Additional header actions can go here */}
        </header>
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </SidebarInset>
    </div>
  );
}

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <SidebarProvider defaultOpen>
      <AppLayoutInternal>{children}</AppLayoutInternal>
    </SidebarProvider>
  );
}
