"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BrainCircuit, LayoutDashboard, Orbit, Settings, Sparkles, Binary, Blend, HelpCircle, RefreshCw, Info, Ruler, BookText, GitCompare } from "lucide-react"

const menuItems = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/whitepaper", label: "White Paper" },
  { href: "/about", label: "About" },
  { href: "/settings", label: "Settings" },
]

const tools = [
    { href: "/contextual-understanding", label: "Contextual Understanding" },
    { href: "/comparative-analysis", label: "Comparative Analysis" },
    { href: "/paradoxical-inquiry", label: "Paradoxical Inquiry" },
    { href: "/adaptive-anticipation", label: "Adaptive Anticipation" },
    { href: "/creative-synthesis", label: "Creative Synthesis" },
    { href: "/emergent-inquiry", label: "Emergent Inquiry" },
    { href: "/serendipity-engine", label: "Serendipity Engine" },
    { href: "/dimensional-analysis", label: "Dimensional Analysis" },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <aside style={{ width: '200px', borderRight: '1px solid #ccc', padding: '1rem', height: '100vh' }}>
      <div>
        <h2>MS Pilot</h2>
      </div>
      <nav>
        <ul>
          {menuItems.map((item) => (
            <li key={item.href} style={{ fontWeight: pathname === item.href ? 'bold' : 'normal' }}>
              <Link href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <hr />
        <p>Tools</p>
        <ul>
          {tools.map((item) => (
            <li key={item.href} style={{ fontWeight: pathname === item.href ? 'bold' : 'normal' }}>
              <Link href={item.href}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
