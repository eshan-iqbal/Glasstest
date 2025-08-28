import { SiteSidebarNav } from './site-sidebar-nav';

export function SiteSidebar() {
  return (
    <div className="hidden border-r bg-card text-card-foreground lg:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <SiteSidebarNav />
      </div>
    </div>
  );
}
