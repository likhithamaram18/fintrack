import { Header } from '@/components/header';
import { BudgetCard } from '@/components/budgets/budget-card';
import { mockBudgets, mockExpenses } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function BudgetsPage() {
  const expensesByCategory = mockExpenses.reduce((acc, expense) => {
    if (!acc[expense.category]) {
      acc[expense.category] = 0;
    }
    acc[expense.category] += expense.amount;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Budgets" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground">
            Your spending goals for this month.
          </p>
          <Button size="sm" className="gap-1">
            <PlusCircle className="h-4 w-4" />
            New Budget
          </Button>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {mockBudgets.map((budget) => (
            <BudgetCard
              key={budget.id}
              budget={budget}
              spent={expensesByCategory[budget.category] || 0}
            />
          ))}
        </div>
      </main>
    </div>
  );
}
