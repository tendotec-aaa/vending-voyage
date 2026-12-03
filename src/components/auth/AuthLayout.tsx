import { LockKeyhole } from "lucide-react";
import { useTranslation } from "react-i18next";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { LanguageMenu } from "@/components/layout/LanguageMenu";

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();
  return (
    <div className="auth-layout flex min-h-svh flex-col bg-background">
      <header className="flex min-h-20 items-center justify-between gap-4 border-b border-border bg-card px-5 sm:px-10">
        <div className="flex items-center gap-4">
          <BrandLogo className="w-24 sm:w-28" />
          <div className="hidden border-l border-border pl-4 sm:block">
            <p className="text-sm font-semibold">{t("sidebar.appName")}</p>
            <p className="text-xs text-muted-foreground">{t("sidebar.appSubtitle")}</p>
          </div>
        </div>
        <LanguageMenu />
      </header>
      <main className="flex flex-1 items-center justify-center px-5 py-12 sm:py-16">
        <div className="w-full max-w-[420px]">{children}</div>
      </main>
      <footer className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-border px-5 py-5 text-xs text-muted-foreground sm:justify-between sm:px-10">
        <p>{t("shell.companySignature")}</p>
        <p className="flex items-center gap-2"><LockKeyhole className="h-3.5 w-3.5" />{t("shell.accountAccess")}</p>
      </footer>
    </div>
  );
}