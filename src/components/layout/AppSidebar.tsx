import { useState } from "react";
import { LayoutDashboard, Truck, ClipboardList, Package, MapPin, Settings, Users, BarChart3, Wrench, LogOut, Layers, Building2, ShoppingCart, Warehouse, Boxes, Target, DollarSign, Route, Shield, TrendingUp, ChevronDown, X, type LucideIcon } from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarFooter, useSidebar } from "@/components/ui/sidebar";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useAuth } from "@/hooks/useAuth";
import { useUserRole } from "@/hooks/useUserRole";
import { useTranslation } from "react-i18next";
import { useMaintenanceTickets } from "@/hooks/useMaintenanceTickets";

type MenuItem = { titleKey: string; icon: LucideIcon; url: string };

function NavigationGroup({ label, items }: { label?: string; items: MenuItem[] }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const { setOpenMobile } = useSidebar();
  const [open, setOpen] = useState(true);
  const { stats } = useMaintenanceTickets();
  const openTickets = stats?.pending ?? 0;
  const menu = <SidebarMenu>{items.map((item) => (
    <SidebarMenuItem key={item.url}>
      <SidebarMenuButton asChild isActive={item.url === "/" ? pathname === "/" : pathname === item.url || pathname.startsWith(`${item.url}/`)} className="h-11 gap-3 px-3 font-medium" tooltip={t(item.titleKey)}>
        <NavLink to={item.url} onClick={() => setOpenMobile(false)}><item.icon className="h-4 w-4" /><span>{t(item.titleKey)}</span>{item.url === "/maintenance" && openTickets > 0 && <span className="ml-auto rounded-full bg-warning px-2 py-0.5 text-xs font-semibold text-white tabular-nums">{openTickets}</span>}</NavLink>
      </SidebarMenuButton>
    </SidebarMenuItem>
  ))}</SidebarMenu>;
  if (!label) return <SidebarGroup><SidebarGroupContent>{menu}</SidebarGroupContent></SidebarGroup>;
  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <SidebarGroup>
        <SidebarGroupLabel asChild>
          <CollapsibleTrigger asChild>
            <Button variant="ghost" className="mb-1 h-10 justify-between px-3 text-xs font-medium text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground">
              <span>{t(label)}</span><ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? "" : "-rotate-90"}`} />
            </Button>
          </CollapsibleTrigger>
        </SidebarGroupLabel>
        <CollapsibleContent><SidebarGroupContent>{menu}</SidebarGroupContent></CollapsibleContent>
      </SidebarGroup>
    </Collapsible>
  );
}

export function AppSidebar() {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const { isAdmin, isAccountant, isOperator, isLoading } = useUserRole();
  const { setOpenMobile } = useSidebar();
  const { t } = useTranslation();
  const backOffice = isAdmin || isAccountant;
  const name = user?.user_metadata?.first_names || user?.user_metadata?.full_name || t("shell.user");
  const handleSignOut = async () => { await signOut(); navigate("/login"); };
  return (
    <Sidebar className="border-r border-sidebar-border">
      <SidebarHeader className="border-b border-sidebar-border px-6 py-6">
        <div className="flex items-center justify-between gap-3">
          <NavLink to={backOffice ? "/" : "/dashboard"} onClick={() => setOpenMobile(false)}><BrandLogo className="w-28" /></NavLink>
          <Button variant="ghost" size="icon" className="text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground md:hidden" onClick={() => setOpenMobile(false)} aria-label={t("common.close")}><X /></Button>
        </div>
        <p className="mt-2 text-xs text-sidebar-muted">{t("sidebar.appSubtitle")}</p>
      </SidebarHeader>
      <SidebarContent className="px-2 py-3">
        {isLoading ? <div className="space-y-3 p-3" aria-label={t("common.loading")}>{[0, 1, 2, 3].map((n) => <Skeleton key={n} className="h-10 bg-sidebar-accent" />)}</div> : <>
          <NavigationGroup items={[
            ...(backOffice ? [{ titleKey: "sidebar.dashboard", icon: LayoutDashboard, url: "/" }] : []),
            ...(isOperator ? [{ titleKey: "sidebar.myDashboard", icon: LayoutDashboard, url: "/dashboard" }] : []),
          ]} />
          <NavigationGroup label="sidebar.operations" items={[
            { titleKey: "sidebar.visitReports", icon: ClipboardList, url: "/visits" },
            { titleKey: "sidebar.routes", icon: Route, url: "/routes" },
            { titleKey: "sidebar.maintenance", icon: Wrench, url: "/maintenance" },
            { titleKey: "sidebar.warehouse", icon: Warehouse, url: "/warehouse" },
          ]} />
          {backOffice && <>
            <NavigationGroup label="sidebar.assetsInventory" items={[
              { titleKey: "sidebar.inventoryValuation", icon: Boxes, url: "/inventory" },
              { titleKey: "sidebar.machines", icon: Truck, url: "/machines" },
              { titleKey: "sidebar.setups", icon: Layers, url: "/setups" },
            ]} />
            <NavigationGroup label="sidebar.locationsGroup" items={[
              { titleKey: "sidebar.locations", icon: MapPin, url: "/locations" },
              { titleKey: "sidebar.spots", icon: Target, url: "/spots" },
            ]} />
            <NavigationGroup label="sidebar.supplyChain" items={[
              { titleKey: "sidebar.suppliers", icon: Building2, url: "/suppliers" },
              { titleKey: "sidebar.purchases", icon: ShoppingCart, url: "/purchases" },
              { titleKey: "sidebar.sales", icon: DollarSign, url: "/sales" },
            ]} />
            <NavigationGroup label="sidebar.insights" items={[
              { titleKey: "sidebar.analytics", icon: BarChart3, url: "/analytics" },
              { titleKey: "sidebar.itemAnalytics", icon: Package, url: "/insights/items" },
              { titleKey: "sidebar.spotHealth", icon: Target, url: "/insights/spots" },
              { titleKey: "sidebar.profitability", icon: TrendingUp, url: "/insights/profitability" },
            ]} />
          </>}
          {isAdmin && <>
            <NavigationGroup label="sidebar.business" items={[
              { titleKey: "sidebar.users", icon: Users, url: "/users" },
              { titleKey: "sidebar.company", icon: Building2, url: "/company" },
            ]} />
            <NavigationGroup label="sidebar.admin" items={[
              { titleKey: "sidebar.operators", icon: Users, url: "/admin/operators" },
              { titleKey: "sidebar.security", icon: Shield, url: "/admin/security" },
            ]} />
          </>}
          <NavigationGroup label="sidebar.personal" items={[
            { titleKey: "sidebar.profile", icon: Users, url: "/profile" },
            { titleKey: "sidebar.settings", icon: Settings, url: "/settings" },
          ]} />
        </>}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border p-4">
        <div className="flex items-center gap-2">
          <NavLink to="/profile" onClick={() => setOpenMobile(false)} className="flex min-w-0 flex-1 items-center gap-3 rounded-md p-1.5 hover:bg-sidebar-accent">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-sidebar-accent text-sm font-semibold text-sidebar-foreground">{String(name).slice(0, 1).toUpperCase()}</div>
            <div className="min-w-0"><p className="truncate text-sm font-medium">{name}</p><p className="truncate text-xs text-sidebar-muted">{user?.email}</p></div>
          </NavLink>
          <Button variant="ghost" size="icon" onClick={handleSignOut} title={t("sidebar.signOut")} aria-label={t("sidebar.signOut")} className="shrink-0 text-sidebar-muted hover:bg-sidebar-accent hover:text-sidebar-foreground"><LogOut className="h-4 w-4" /></Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
