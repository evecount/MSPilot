
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BrainCircuit, LayoutDashboard, Orbit, Settings, Sparkles, Binary, Blend, HelpCircle, RefreshCw, Info } from "lucide-react"

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar"

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/contextual-understanding", label: "Contextual Understanding", icon: BrainCircuit },
  { href: "/paradoxical-inquiry", label: "Paradoxical Inquiry", icon: Binary },
  { href: "/adaptive-anticipation", label: "Adaptive Anticipation", icon: Sparkles },
  { href: "/creative-synthesis", label: "Creative Synthesis", icon: Blend },
  { href: "/emergent-inquiry", label: "Emergent Inquiry", icon: HelpCircle },
  { href: "/serendipity-engine", label: "Serendipity Engine", icon: RefreshCw },
]

const bottomMenuItems = [
    { href: "/about", label: "About", icon: Info },
    { href: "/settings", label: "Settings", icon: Settings },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Orbit className="w-8 h-8 text-primary" />
          <h2 className="text-xl font-headline tracking-wider">ParadoxPilot</h2>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
                tooltip={{ children: item.label, side: "right", align: "center" }}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
       <SidebarContent className="mt-auto">
        <SidebarMenu>
            {bottomMenuItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                    asChild
                    isActive={pathname.startsWith(item.href)}
                    tooltip={{ children: item.label, side: "right", align: "center" }}
                >
                    <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                    </Link>
                </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  )
}
