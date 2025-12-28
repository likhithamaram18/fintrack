import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { Budget } from '@/lib/types';

interface BudgetCardProps {
  budget: Budget;
  spent: number;
}

export function BudgetCard({ budget, spent }: BudgetCardProps) {
  const progress = (spent / budget.amount) * 100;
  const remaining = budget.amount - spent;

  const getProgressColor = () => {
    if (progress > 90) return 'bg-destructive';
    if (progress > 75) return 'bg-yellow-500'; // Kept yellow as it's not in theme colors
    return 'bg-primary';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{budget.category}</CardTitle>
        <CardDescription>
          <span className="font-semibold text-foreground">₹{spent.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span> spent of ₹{budget.amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Progress value={progress} indicatorClassName={getProgressColor()} />
      </CardContent>
      <CardFooter className='text-sm text-muted-foreground'>
        {remaining >= 0
          ? `₹${remaining.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} remaining`
          : `₹${Math.abs(remaining).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} over budget`}
      </CardFooter>
    </Card>
  );
}
