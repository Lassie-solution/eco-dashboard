import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  label: string;
  value: string | number;
  className?: string;
  valueClassName?: string;
  isNegative?: boolean;
  prefix?: string;
  trend?: number;
  icon?: LucideIcon;
}

export function MetricCard({ 
  label, 
  value, 
  className,
  valueClassName,
  isNegative = false,
  prefix = "",
  trend,
  icon: Icon
}: MetricCardProps) {
  return (
    <div className={cn(
      "bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group hover:scale-[1.02]",
      className
    )}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{label}</p>
        {Icon && (
          <div className={cn(
            "p-2 rounded-lg",
            isNegative 
              ? "bg-red-100 dark:bg-red-900/30" 
              : "bg-green-100 dark:bg-green-900/30"
          )}>
            <Icon className={cn(
              "h-4 w-4",
              isNegative ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"
            )} />
          </div>
        )}
      </div>
      <div className="space-y-2">
        <p className={cn(
          "text-2xl font-bold",
          isNegative ? "text-red-600 dark:text-red-400" : "text-gray-900 dark:text-gray-100",
          valueClassName
        )}>
          {prefix}{value}
        </p>
        {trend !== undefined && (
          <div className="flex items-center gap-1">
            <span className={cn(
              "text-xs font-medium px-2 py-1 rounded-full",
              trend > 0 
                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" 
                : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
            )}>
              {trend > 0 ? "+" : ""}{trend}%
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">vs last month</span>
          </div>
        )}
      </div>
    </div>
  );
}