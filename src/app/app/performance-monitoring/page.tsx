"use client" // Required for Recharts client components

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/chart";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import type { ChartConfig } from "@/components/ui/chart"

const overallPerformanceData = [
  { month: "Jan", output: 4000, efficiency: 0.85, errorRate: 0.05 },
  { month: "Feb", output: 3000, efficiency: 0.82, errorRate: 0.06 },
  { month: "Mar", output: 5000, efficiency: 0.88, errorRate: 0.04 },
  { month: "Apr", output: 4500, efficiency: 0.86, errorRate: 0.045 },
  { month: "May", output: 6000, efficiency: 0.90, errorRate: 0.03 },
  { month: "Jun", output: 5500, efficiency: 0.89, errorRate: 0.035 },
];

const chartConfig = {
  output: {
    label: "Output (Units)",
    color: "hsl(var(--chart-1))",
  },
  efficiency: {
    label: "Efficiency (%)",
    color: "hsl(var(--chart-2))",
  },
  errorRate: {
    label: "Error Rate (%)",
    color: "hsl(var(--chart-3))",
  },
} satisfies ChartConfig

export default function PerformanceMonitoringPage() {
  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-foreground">Performance Monitoring</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Total Output</CardTitle>
            <CardDescription>Last 30 days</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-primary">150,320 <span className="text-lg font-normal text-muted-foreground">units</span></p>
            <p className="text-sm text-green-500">+5.2% from last month</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Overall Efficiency</CardTitle>
            <CardDescription>Current average</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-primary">87.5<span className="text-lg font-normal text-muted-foreground">%</span></p>
            <p className="text-sm text-green-500">+1.1% from last week</p>
          </CardContent>
        </Card>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Error Rate</CardTitle>
            <CardDescription>Current average</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold text-destructive">4.2<span className="text-lg font-normal text-muted-foreground">%</span></p>
            <p className="text-sm text-red-500">+0.3% from last week</p>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Monthly Output Trend</CardTitle>
          <CardDescription>Output units per month for the last 6 months.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={overallPerformanceData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--foreground))" />
                <YAxis stroke="hsl(var(--foreground))" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Bar dataKey="output" fill="var(--color-output)" radius={4} />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Efficiency & Error Rate Over Time</CardTitle>
          <CardDescription>Monthly trends for efficiency and error rates.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={overallPerformanceData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="month" stroke="hsl(var(--foreground))" />
                <YAxis yAxisId="left" stroke="var(--color-efficiency)" />
                <YAxis yAxisId="right" orientation="right" stroke="var(--color-errorRate)" />
                <ChartTooltip content={<ChartTooltipContent />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Line yAxisId="left" type="monotone" dataKey="efficiency" stroke="var(--color-efficiency)" strokeWidth={2} dot={{ fill: "var(--color-efficiency)" }} activeDot={{ r: 6 }} name="Efficiency (%)" />
                <Line yAxisId="right" type="monotone" dataKey="errorRate" stroke="var(--color-errorRate)" strokeWidth={2} dot={{ fill: "var(--color-errorRate)" }} activeDot={{ r: 6 }} name="Error Rate (%)" />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}

// Metadata needs to be exported from a server component or page file directly, not a "use client" file.
// Let's ensure this file is treated as a server component by default by Next.js by not having "use client" at the top.
// The client components from recharts are fine.
// However, since this page uses recharts, it must be a client component.
// So, the title will be set in app/(app)/layout.tsx or similar if dynamic, or we add metadata export here.
// For simplicity here, we've made the whole page a client component.
export const metadata = {
    title: "Performance Monitoring | NexusFactoryAI",
    description: "Real-time performance dashboards displaying key metrics.",
};
