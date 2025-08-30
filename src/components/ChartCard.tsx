import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";

interface ChartCardProps {
  title: string;
  type: "profit" | "cashflow";
}

const profitData = [
  { date: "jan. de 2025", value: 200000 },
  { date: "fev. de 2025", value: 800000 },
  { date: "mar. de 2025", value: 1200000 },
  { date: "abr. de 2025", value: 1400000 },
  { date: "mai. de 2025", value: 1600000 },
  { date: "jun. de 2025", value: 1800000 },
];

const cashflowData = [
  { date: "jan. de 2025", entradas: 500000, saidas: 2000000, lucro: -1500000 },
  { date: "fev. de 2025", entradas: 800000, saidas: 1700000, lucro: -900000 },
  { date: "mar. de 2025", entradas: 1200000, saidas: 1400000, lucro: -200000 },
  { date: "abr. de 2025", entradas: 1600000, saidas: 1200000, lucro: 400000 },
  { date: "mai. de 2025", entradas: 2000000, saidas: 1000000, lucro: 1000000 },
  { date: "jun. de 2025", entradas: 2200000, saidas: 800000, lucro: 1400000 },
];

export function ChartCard({ title, type }: ChartCardProps) {
  const [view, setView] = useState<"monthly" | "annual">("monthly");
  
  const formatCurrency = (value: number) => {
    return `R$ ${(value / 1000).toFixed(0)},00`;
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-medium">{title}</CardTitle>
        <div className="flex gap-2">
          <Button
            variant={view === "monthly" ? "default" : "outline"}
            size="sm"
            onClick={() => setView("monthly")}
            className={view === "monthly" ? "bg-primary text-primary-foreground" : ""}
          >
            Mensal
          </Button>
          <Button
            variant={view === "annual" ? "default" : "outline"}
            size="sm"
            onClick={() => setView("annual")}
            className={view === "annual" ? "bg-primary text-primary-foreground" : ""}
          >
            Anual
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          {type === "profit" ? (
            <LineChart data={profitData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={formatCurrency} />
              <Tooltip formatter={formatCurrency} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(var(--chart-teal))" 
                strokeWidth={2}
                name="Lucro"
                dot={{ fill: "hsl(var(--chart-teal))" }}
              />
            </LineChart>
          ) : (
            <LineChart data={cashflowData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} tickFormatter={formatCurrency} />
              <Tooltip formatter={formatCurrency} />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="entradas" 
                stroke="hsl(var(--chart-green))" 
                strokeWidth={2}
                name="Entradas"
                dot={{ fill: "hsl(var(--chart-green))" }}
              />
              <Line 
                type="monotone" 
                dataKey="saidas" 
                stroke="hsl(var(--chart-red))" 
                strokeWidth={2}
                name="Saídas"
                dot={{ fill: "hsl(var(--chart-red))" }}
              />
              <Line 
                type="monotone" 
                dataKey="lucro" 
                stroke="hsl(var(--chart-teal))"
                strokeWidth={2}
                name="Lucro"
                dot={{ fill: "hsl(var(--chart-teal))" }}
              />
            </LineChart>
          )}
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}