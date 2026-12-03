import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { ChevronRight, LogOut, Settings, UserRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { LanguageMenu } from "./LanguageMenu";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

interface AppLayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

export function AppLayout({ children, title, subtitle, actions }: AppLayoutProps) {
  const { t } = useTranslation();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const name = user?.user_metadata?.first_names || user?.user_metadata?.full_name || t("shell.user");
  return (
    <SidebarProvider>
      <div className="flex min-h-svh w-full bg-background">
        <AppSidebar />
        <main className="flex min-h-svh min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4 sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-3">
              <SidebarTrigger className="h-11 w-11 shrink-0" aria-label={t("shell.toggleNavigation")} title={t("shell.toggleNavigation")} />
              <nav aria-label={t("shell.navigation")} className="flex min-w-0 items-center gap-2 text-sm">
                <span className="hidden text-muted-foreground lg:block">{t("shell.workspace")}</span>
                <ChevronRight className="hidden h-3.5 w-3.5 shrink-0 text-muted-foreground lg:block" />
                <span className="truncate font-medium">{title || t("sidebar.appName")}</span>
              </nav>
            </div>
            <div className="flex shrink-0 items-center gap-1 sm:gap-2">
              <LanguageMenu />
              <NotificationBell />
              <div className="mx-1 h-6 border-l border-border" />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" aria-label={t("shell.accountMenu")} title={t("shell.accountMenu")} className="rounded-md border border-border bg-muted font-semibold">{String(name).slice(0, 1).toUpperCase()}</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-60">
                  <DropdownMenuLabel className="min-w-0"><p className="truncate">{name}</p><p className="truncate text-xs font-normal text-muted-foreground">{user?.email}</p></DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="min-h-11 gap-2" onSelect={() => navigate("/profile")}><UserRound className="h-4 w-4" />{t("sidebar.profile")}</DropdownMenuItem>
                  <DropdownMenuItem className="min-h-11 gap-2" onSelect={() => navigate("/settings")}><Settings className="h-4 w-4" />{t("sidebar.settings")}</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="min-h-11 gap-2 text-destructive" onSelect={async () => { await signOut(); navigate("/login"); }}><LogOut className="h-4 w-4" />{t("sidebar.signOut")}</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </header>
          {(title || actions) && (
            <section className="px-4 pb-5 pt-7 sm:px-6 lg:px-8 lg:pt-8">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div className="min-w-0">
                  {title && <h1 className="break-words text-2xl font-semibold leading-tight sm:text-3xl">{title}</h1>}
                  {subtitle && <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted-foreground">{subtitle}</p>}
                </div>
                {actions && <div className="flex shrink-0 flex-wrap items-center gap-2 [&>*]:max-w-full">{actions}</div>}
              </div>
            </section>
          )}
          <div className="app-page-content min-w-0 flex-1 px-4 pb-8 pt-2 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </SidebarProvider>
  );
}
