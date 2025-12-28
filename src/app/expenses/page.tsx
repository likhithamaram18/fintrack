import { Header } from '@/components/header';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { ExpensesTable } from '@/components/expenses/expenses-table';
import { AddExpenseSheet } from '@/components/expenses/add-expense-sheet';

export default function ExpensesPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Expenses" />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="flex items-center">
            <div className='flex-1' />
          <AddExpenseSheet>
            <Button size="sm" className="gap-1">
              <PlusCircle className="h-4 w-4" />
              Add Expense
            </Button>
          </AddExpenseSheet>
        </div>
        <ExpensesTable />
      </main>
    </div>
  );
}
