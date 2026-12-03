import logo from "@/assets/xci-logo-transparent.png.asset.json";
import { cn } from "@/lib/utils";

export function BrandLogo({ className }: { className?: string }) {
  return <img src={logo.url} alt="XCI" width={874} height={193} className={cn("h-auto w-28 shrink-0", className)} />;
}
