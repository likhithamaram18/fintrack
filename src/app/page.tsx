
import { mockExpenses, mockBudgets } from '@/lib/data';
import { Header } from '@/components/header';
import { SummaryCard } from '@/components/dashboard/summary-card';
import { RecentExpenses } from '@/components/dashboard/recent-expenses';
import { SpendingOverview } from '@/components/dashboard/spending-overview';
import { CircleDollarSign, Target, Banknote, Landmark } from 'lucide-react';

export default function DashboardPage() {
  const totalExpenses = mockExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const totalBudget = mockBudgets.reduce((sum, budget) => sum + budget.amount, 0);
  const remainingBudget = totalBudget - totalExpenses;
  const averageTransaction = mockExpenses.length > 0 ? totalExpenses / mockExpenses.length : 0;

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Dashboard" />
      <main className="flex flex-1 flex-col gap-4 p-4 pt-8 md:gap-8 md:p-8">
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
          <SummaryCard
            title="Total Spent (Month)"
            value={`₹${totalExpenses.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            icon={CircleDollarSign}
            change="+2.5% from last month"
          />
          <SummaryCard
            title="Remaining Budget"
            value={`₹${remainingBudget.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            icon={Target}
            change={`${((remainingBudget/totalBudget)*100).toFixed(0)}% of total`}
            
          />
          <SummaryCard
            title="Largest Expense"
            value={`₹${Math.max(...mockExpenses.map(e => e.amount)).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            icon={Banknote}
            change="Shopping"
          />
          <SummaryCard
            title="Average Transaction"
            value={`₹${averageTransaction.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
            icon={Landmark}
            change="vs ₹6,875.00 last month"
          />
        </div>
        <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
          <SpendingOverview />
          <RecentExpenses />
        </div>
      </main>
    </div>
  );
}
