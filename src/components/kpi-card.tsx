import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TrendingUp, TrendingDown, Minus, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface KPICardProps {
  label: string;
  value: string | number;
  unit?: string;
  target?: number;
  trend?: 'up' | 'down' | 'stable';
  change?: number;
  status?: 'success' | 'warning' | 'critical' | 'neutral';
  icon?: React.ReactNode;
}

export function KPICard({ label, value, unit, target, trend, change, status = 'neutral', icon }: KPICardProps) {
  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="h-4 w-4" />;
    if (trend === 'down') return <TrendingDown className="h-4 w-4" />;
    return <Minus className="h-4 w-4" />;
  };

  const getStatusColor = () => {
    switch (status) {
      case 'success':
        return 'bg-emerald-50 border-emerald-200';
      case 'warning':
        return 'bg-amber-50 border-amber-200';
      case 'critical':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-white border-zinc-200';
    }
  };

  const getTextColor = () => {
    switch (status) {
      case 'success':
        return 'text-emerald-700';
      case 'warning':
        return 'text-amber-700';
      case 'critical':
        return 'text-red-700';
      default:
        return 'text-zinc-900';
    }
  };

  return (
    <Card className={cn('p-6 border transition-all hover:shadow-xl hover:scale-105 shadow-lg', getStatusColor())}>
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2">
          {icon && (
            <div className={cn(
              'p-2 rounded-lg',
              status === 'success' ? 'bg-emerald-100 text-emerald-600' :
              status === 'warning' ? 'bg-amber-100 text-amber-600' :
              status === 'critical' ? 'bg-red-100 text-red-600' :
              'bg-blue-100 text-blue-600'
            )}>
              {icon}
            </div>
          )}
          <h3 className="text-sm font-medium text-zinc-600">{label}</h3>
        </div>
        {status === 'critical' && (
          <AlertTriangle className="h-5 w-5 text-red-500 animate-pulse" />
        )}
      </div>

      <div className="space-y-3">
        <div className="flex items-baseline gap-2">
          <span className={cn('text-3xl font-bold tracking-tight', getTextColor())}>
            {value}
          </span>
          {unit && (
            <span className="text-sm text-zinc-500">{unit}</span>
          )}
        </div>

        <div className="flex items-center gap-3">
          {trend && change !== undefined && (
            <div className={cn(
              'flex items-center gap-1 text-sm',
              trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-red-600' : 'text-zinc-500'
            )}>
              {getTrendIcon()}
              <span className="font-medium">{Math.abs(change)}%</span>
            </div>
          )}

          {target && (
            <div className="text-sm text-zinc-500">
              Target: <span className="font-medium text-zinc-700">{target}</span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
