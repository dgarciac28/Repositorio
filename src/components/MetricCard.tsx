import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import type { ReactNode } from 'react';

interface MetricCardProps {
  icon: ReactNode;
  title: string;
  value: number | string;
  unit: string;
  className?: string;
}

export function MetricCard({ icon, title, value, unit, className }: MetricCardProps) {
  return (
    <Card className={cn('shadow-lg transition-transform hover:scale-105', className)}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <div className="text-muted-foreground">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-4xl font-bold font-headline text-accent">
          {value}
          <span className="text-xl font-medium text-muted-foreground ml-2">{unit}</span>
        </div>
      </CardContent>
    </Card>
  );
}
