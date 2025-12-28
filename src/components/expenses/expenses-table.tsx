import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal } from 'lucide-react';
import { mockExpenses } from '@/lib/data';
import { AddExpenseSheet } from './add-expense-sheet';

const categoryColors: { [key: string]: string } = {
    Food: 'bg-red-500/20 text-red-700 dark:text-red-300',
    Transport: 'bg-blue-500/20 text-blue-700 dark:text-blue-300',
    Entertainment: 'bg-purple-500/20 text-purple-700 dark:text-purple-300',
    Shopping: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300',
    Utilities: 'bg-green-500/20 text-green-700 dark:text-green-300',
    Health: 'bg-pink-500/20 text-pink-700 dark:text-pink-300',
    Other: 'bg-gray-500/20 text-gray-700 dark:text-gray-300',
  };

export function ExpensesTable() {
    const sortedExpenses = [...mockExpenses].sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <Card>
      <CardHeader>
        <CardTitle>All Expenses</CardTitle>
        <CardDescription>
          A detailed list of your recent transactions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Description</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedExpenses.map((expense) => (
              <TableRow key={expense.id}>
                <TableCell className="font-medium">
                  {expense.description}
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`border-0 ${categoryColors[expense.category]}`}>
                    {expense.category}
                  </Badge>
                </TableCell>
                <TableCell>{expense.date.toLocaleDateString()}</TableCell>
                <TableCell className="text-right">
                  ₹{expense.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button aria-haspopup="true" size="icon" variant="ghost">
                        <MoreHorizontal className="h-4 w-4" />
                        <span className="sr-only">Toggle menu</span>
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuLabel>Actions</DropdownMenuLabel>
                      <AddExpenseSheet expense={expense}>
                        <button className="relative flex cursor-default select-none items-center rounded-sm px-2 py-1.5 text-sm outline-none transition-colors focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 w-full">Edit</button>
                      </AddExpenseSheet>
                      <DropdownMenuItem>Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
