'use client';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';
import { mockExpenses } from '@/lib/data';
import { categories as allCategories } from '@/lib/types';
import { Bar, BarChart, Line, LineChart, Pie, PieChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const COLORS = [
  'hsl(var(--chart-1))',
  'hsl(var(--chart-2))',
  'hsl(var(--chart-3))',
  'hsl(var(--chart-4))',
  'hsl(var(--chart-5))',
];

export function CategoryPieChart() {
    const data = allCategories.map((category) => ({
      name: category,
      value: mockExpenses
        .filter((expense) => expense.category === category)
        .reduce((sum, expense) => sum + expense.amount, 0),
    })).filter(item => item.value > 0);

  return (
    <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
            <Tooltip
                cursor={{ fill: 'hsl(var(--secondary))' }}
                content={<ChartTooltipContent nameKey="name" formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />}
            />
            <Pie
                data={data}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={150}
                fill="#8884d8"
                dataKey="value"
            >
                {data.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
            </Pie>
            <ChartLegend content={<ChartLegendContent />} />
            </PieChart>
        </ResponsiveContainer>
    </div>
  );
}


export function SpendingLineChart() {
    const data = Array.from({ length: 30 }).map((_, i) => {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const day = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        const total = mockExpenses
          .filter(
            (e) => e.date.getDate() === d.getDate() && e.date.getMonth() === d.getMonth()
          )
          .reduce((sum, e) => sum + e.amount, 0);
        return { name: day, total };
      }).reverse();

    return (
        <div className="h-[400px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
            <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
            <Tooltip
              cursor={{ stroke: 'hsl(var(--primary))', strokeWidth: 2, strokeDasharray: '3 3' }}
              content={<ChartTooltipContent formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />}
            />
            <Line type="monotone" dataKey="total" stroke="hsl(var(--primary))" strokeWidth={2} dot={{ r: 4, fill: 'hsl(var(--primary))' }} activeDot={{ r: 8, style: { stroke: 'hsl(var(--background))' } }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    );
}

export function MonthlyBarChart() {
    const data = [
        { name: 'Two Months Ago', total: 120898.34 },
        { name: 'Last Month', total: 140017.5 },
        { name: 'This Month', total: mockExpenses.reduce((sum, e) => sum + e.amount, 0) },
      ];

    return (
        <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
                <XAxis
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                />
                <YAxis
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip
                cursor={{ fill: 'hsl(var(--secondary))' }}
                content={<ChartTooltipContent formatter={(value) => `₹${Number(value).toLocaleString('en-IN')}`} />}
                />
                <Bar
                dataKey="total"
                fill="hsl(var(--primary))"
                radius={[4, 4, 0, 0]}
                />
            </BarChart>
            </ResponsiveContainer>
        </div>
    );
}
