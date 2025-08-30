import { Button } from "@/components/ui/button";
import { MetricCard } from "@/components/MetricCard";
import { ChartCard } from "@/components/ChartCard";
import { ClientTable } from "@/components/ClientTable";
import { FileDown, Filter, TrendingUp, TrendingDown } from "lucide-react";

export function Dashboard() {
  const metrics = [
    { label: "Revenue", value: "1.820,00", prefix: "R$ ", trend: 12.5, icon: TrendingUp },
    { label: "Cash Flow", value: "2.200,00", prefix: "R$ ", trend: 8.2, icon: TrendingUp },
    { label: "Net Profit", value: "380,00", prefix: "-R$ ", isNegative: true, trend: -5.4, icon: TrendingDown },
    { label: "Active Clients", value: "2", trend: 15.0, icon: TrendingUp },
    { label: "Total Invoices", value: "3", trend: 3.1, icon: TrendingUp },
  ];

  return (
    <div className="p-6 space-y-6 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 min-h-screen">
      {/* Header with Actions */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Analytics Dashboard</h1>
          <p className="text-muted-foreground mt-1">Track your financial performance in real-time</p>
        </div>
        <div className="flex gap-3">
          <Button className="bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg transition-all duration-200 hover:shadow-xl">
            <FileDown className="mr-2 h-4 w-4" />
            Export to Excel
          </Button>
          <Button className="bg-gradient-to-r from-purple-600 to-purple-700 text-white hover:from-purple-700 hover:to-purple-800 shadow-lg transition-all duration-200 hover:shadow-xl">
            <Filter className="mr-2 h-4 w-4" />
            Show Filters
          </Button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {metrics.map((metric, index) => (
          <MetricCard
            key={index}
            label={metric.label}
            value={metric.value}
            prefix={metric.prefix}
            isNegative={metric.isNegative}
            trend={metric.trend}
            icon={metric.icon}
          />
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartCard title="Lucro" type="profit" />
        <ChartCard title="Fluxo Caixa" type="cashflow" />
      </div>

      {/* Client Table */}
      <ClientTable />
    </div>
  );
}