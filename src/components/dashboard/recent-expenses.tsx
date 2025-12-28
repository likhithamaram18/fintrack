import Link from 'next/link';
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
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import { mockExpenses } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const categoryColors: { [key: string]: string } = {
  Food: 'bg-red-500/20 text-red-700 dark:text-red-300',
  Transport: 'bg-blue-500/20 text-blue-700 dark:text-blue-300',
  Entertainment: 'bg-purple-500/20 text-purple-700 dark:text-purple-300',
  Shopping: 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300',
  Utilities: 'bg-green-500/20 text-green-700 dark:text-green-300',
  Health: 'bg-pink-500/20 text-pink-700 dark:text-pink-300',
  Other: 'bg-gray-500/20 text-gray-700 dark:text-gray-300',
};

export function RecentExpenses() {
    const recentExpenses = [...mockExpenses].sort((a, b) => b.date.getTime() - a.date.getTime()).slice(0, 6);

  return (
    <Card className="xl:col-span-2">
      <CardHeader className="flex flex-row items-center">
        <div className="grid gap-2">
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>
            Most recent spending from the last 30 days.
          </CardDescription>
        </div>
        <Button asChild size="sm" className="ml-auto gap-1">
          <Link href="/expenses">
            View All
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Transaction</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recentExpenses.map((expense) => (
              <TableRow key={expense.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="hidden h-9 w-9 sm:flex">
                       <AvatarFallback className="text-xs">{expense.category.slice(0,1)}</AvatarFallback>
                    </Avatar>
                    <div className="font-medium">{expense.description}</div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant="outline" className={`border-0 ${categoryColors[expense.category]}`}>
                    {expense.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-right font-medium">
                  -₹{expense.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
