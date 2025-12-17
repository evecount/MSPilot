import { AppSidebar } from "@/components/app-sidebar";

// This page had a theme toggler which is no longer relevant in the '1995' style.
// It can be removed from the sidebar. For now, it will be a simple page.

export default function SettingsPage() {
  return (
    <div className="app-container">
      <AppSidebar />
      <main>
        <h1>Settings</h1>
        <div style={{ border: '2px solid #ccc', padding: '1rem', marginTop: '1rem' }}>
          <h2>Appearance</h2>
          <p>
            The visual theme is intentionally basic to focus on functionality. There are no appearance settings to configure.
          </p>
        </div>
      </main>
    </div>
  );
}
