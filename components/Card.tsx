import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}

export default function Card({ children, className, title, subtitle }: CardProps) {
  return (
    <div className={cn(
      "bg-white rounded-lg shadow-md p-6 border border-gray-200",
      className
    )}>
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h3 className="text-xl font-bold text-gray-900">{title}</h3>}
          {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
        </div>
      )}
      {children}
    </div>
  );
}

export function StatCard({ 
  title, 
  value, 
  subtitle, 
  icon, 
  trend,
  className 
}: { 
  title: string; 
  value: string | number; 
  subtitle?: string; 
  icon?: string;
  trend?: 'up' | 'down' | 'stable';
  className?: string;
}) {
  return (
    <Card className={cn("hover:shadow-lg transition-shadow", className)}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>
        {icon && (
          <div className="text-4xl ml-4">{icon}</div>
        )}
      </div>
      {trend && (
        <div className="mt-4 flex items-center">
          {trend === 'up' && <span className="text-red-500 text-sm">↑ Increasing</span>}
          {trend === 'down' && <span className="text-green-500 text-sm">↓ Decreasing</span>}
          {trend === 'stable' && <span className="text-blue-500 text-sm">→ Stable</span>}
        </div>
      )}
    </Card>
  );
}
