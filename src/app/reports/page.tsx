import { Header } from '@/components/header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { CategoryPieChart, SpendingLineChart, MonthlyBarChart } from '@/components/reports/charts';

export default function ReportsPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Reports" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <Tabs defaultValue="overview">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">By Category</TabsTrigger>
            <TabsTrigger value="analytics">Over Time</TabsTrigger>
            <TabsTrigger value="notifications">Monthly</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>Spending by Category</CardTitle>
                <CardDescription>
                  A breakdown of your spending across different categories.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <CategoryPieChart />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="analytics">
          <Card>
              <CardHeader>
                <CardTitle>Spending Over Time</CardTitle>
                <CardDescription>
                  Your spending trend for the last 30 days.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <SpendingLineChart />
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="notifications">
          <Card>
              <CardHeader>
                <CardTitle>Monthly Spending Comparison</CardTitle>
                <CardDescription>
                  Your spending this month compared to the previous two months.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <MonthlyBarChart />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
