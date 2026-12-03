import { LucideIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";

const TONES: Record<string, string> = {
  "text-emerald-600": "bg-emerald-50 text-emerald-600 ring-emerald-100",
  "text-primary": "bg-primary/10 text-primary ring-primary/15",
  "text-amber-600": "bg-amber-50 text-amber-600 ring-amber-100",
  "text-violet-600": "bg-violet-50 text-violet-600 ring-violet-100",
  "text-sky-600": "bg-sky-50 text-sky-600 ring-sky-100",
  "text-destructive": "bg-red-50 text-red-600 ring-red-100",
};

interface KPICardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: LucideIcon;
  iconColor?: string;
  loading?: boolean;
}

export function KPICard({ title, value, change, changeType = "neutral", icon: Icon, iconColor = "text-primary", loading }: KPICardProps) {
  return (
    <Card className="p-5 bg-card border-border/70 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-muted-foreground leading-snug">{title}</p>
        <div className={cn("grid h-10 w-10 shrink-0 place-items-center rounded-lg ring-1", TONES[iconColor] ?? TONES["text-primary"])}>
          <Icon className="h-5 w-5" strokeWidth={2.2} />
        </div>
      </div>
      {loading ? (
        <>
          <Skeleton className="h-8 w-24 mt-3" />
          <Skeleton className="h-4 w-28 mt-2" />
        </>
      ) : (
        <>
          <p className="text-2xl font-bold text-foreground mt-2 tabular-nums">{value}</p>
          {change && (
            <p className={cn("text-xs mt-2 font-medium leading-snug",
              changeType === "positive" && "text-emerald-600",
              changeType === "negative" && "text-destructive",
              changeType === "neutral" && "text-muted-foreground")}>{change}</p>
          )}
        </>
      )}
    </Card>
  );
}
