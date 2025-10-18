import {
  Sidebar,
  SidebarContent,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { SIDEBAR_ITEMS } from "@/constants";
import { Link } from "@/Router";

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon" className="main-sb transition-colors-300">
      <SidebarHeader className="main-sb-header">
        <SidebarTrigger className="main-sb-trigger" />
      </SidebarHeader>
      <SidebarContent className="main-sb-content">
        <SidebarGroupContent className="main-sb-group-content">
          <SidebarMenu className="main-sb-menu">
            {SIDEBAR_ITEMS.map((item) => (
              <SidebarMenuItem key={item.title} className="main-sb-menu-item">
                <SidebarMenuButton asChild>
                  <Link to={item.url}>
                    <item.icon className="main-sb-menu-item-icon" />
                    <span>{item.title}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarContent>
    </Sidebar>
  );
}
