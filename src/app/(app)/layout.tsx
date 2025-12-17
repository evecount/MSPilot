import type { ReactNode } from "react"
import { AppSidebar } from "@/components/app-sidebar"

export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        {children}
      </main>
    </div>
  )
}
