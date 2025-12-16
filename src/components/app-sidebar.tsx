
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BrainCircuit, LayoutDashboard, Orbit, Settings, Sparkles, Binary, Blend, HelpCircle, RefreshCw, Info, Ruler, BookText, GitCompare, CaseSensitive } from "lucide-react"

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
  { href: "/case-studies", label: "Case Studies", icon: BookText },
  { href: "/whitepaper", label: "White Paper", icon: BookText },
  { href: "/about", label: "About", icon: Info },
  { href: "/settings", label: "Settings", icon: Settings },
]

const tools = [
    { href: "/contextual-understanding", label: "Contextual Understanding", icon: BrainCircuit },
    { href: "/comparative-analysis", label: "Comparative Analysis", icon: GitCompare },
    { href: "/paradoxical-inquiry", label: "Paradoxical Inquiry", icon: Binary },
    { href: "/adaptive-anticipation", label: "Adaptive Anticipation", icon: Sparkles },
    { href: "/creative-synthesis", label: "Creative Synthesis", icon: Blend },
    { href: "/emergent-inquiry", label: "Emergent Inquiry", icon: HelpCircle },
    { href: "/serendipity-engine", label: "Serendipity Engine", icon: RefreshCw },
    { href: "/dimensional-analysis", label: "Dimensional Analysis", icon: Ruler },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2 p-2">
          <Orbit className="w-8 h-8 text-primary" />
          <h2 className="text-xl font-headline tracking-wider">MS Pilot</h2>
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
         <SidebarMenu>
            <p className="px-4 text-xs text-muted-foreground uppercase tracking-wider mb-2 mt-4 group-data-[collapsible=icon]:text-center">Tools</p>
          {tools.map((item) => (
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
