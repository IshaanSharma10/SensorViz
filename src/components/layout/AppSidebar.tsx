import { NavLink, useLocation } from "react-router-dom";
import {
  BarChart3,
  Activity,
  Settings,
  LayoutDashboard,
  Zap,
  Database
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const navItems = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Live View", url: "/live", icon: Activity },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "Settings", url: "/settings", icon: Settings },
];

const sensorItems = [
  { title: "Accelerometer", icon: Zap, status: "active" },
  { title: "Gyroscope", icon: Activity, status: "active" },
  { title: "Temperature", icon: Database, status: "inactive" },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const isCollapsed = state === "collapsed";

  const isActive = (path: string) => currentPath === path;
  const getNavCls = ({ isActive }: { isActive: boolean }) =>
    `nav-item ${isActive ? 'active' : ''}`;

  return (
    <Sidebar collapsible="icon">
      <SidebarContent className="bg-sidebar border-r border-white/10">
        <SidebarGroup>
          <SidebarGroupLabel className="text-muted-foreground font-orbitron text-xs uppercase tracking-wider mb-4">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <NavLink to={item.url} end className={getNavCls}>
                      <item.icon className="w-5 h-5" />
                      {!isCollapsed && <span className="font-medium">{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!isCollapsed && (
          <SidebarGroup>
            <SidebarGroupLabel className="text-muted-foreground font-orbitron text-xs uppercase tracking-wider mb-4">
              Sensors
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {sensorItems.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <div className="flex items-center gap-3 px-4 py-2 rounded-lg">
                      <item.icon className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground flex-1">{item.title}</span>
                      <div className={`w-2 h-2 rounded-full ${
                        item.status === 'active' ? 'bg-secondary animate-glow-pulse' : 'bg-muted'
                      }`} />
                    </div>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>
    </Sidebar>
  );
}