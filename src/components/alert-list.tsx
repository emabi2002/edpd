import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, AlertCircle, Info, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Alert {
  id: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
  title: string;
  source: string;
  time: string;
  status: string;
}

interface AlertListProps {
  alerts: Alert[];
  title?: string;
  maxItems?: number;
}

export function AlertList({ alerts, title = 'Active Alerts', maxItems }: AlertListProps) {
  const displayAlerts = maxItems ? alerts.slice(0, maxItems) : alerts;

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return <AlertTriangle className="h-4 w-4" />;
      case 'HIGH':
        return <AlertCircle className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-500 text-white';
      case 'HIGH':
        return 'bg-orange-500 text-white';
      case 'MEDIUM':
        return 'bg-amber-500 text-white';
      default:
        return 'bg-blue-500 text-white';
    }
  };

  return (
    <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow border-2">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-zinc-900">{title}</h3>
        <Badge variant="destructive" className="shadow-md">{alerts.length} Active</Badge>
      </div>

      <div className="space-y-2">
        {displayAlerts.length === 0 ? (
          <div className="py-8 text-center text-sm text-zinc-500">
            No active alerts
          </div>
        ) : (
          displayAlerts.map((alert) => (
            <div
              key={alert.id}
              className="flex items-start gap-3 rounded-lg border border-zinc-200 bg-white p-3 transition-colors hover:bg-zinc-50"
            >
              <div className={cn('rounded-full p-1.5', getSeverityColor(alert.severity))}>
                {getSeverityIcon(alert.severity)}
              </div>

              <div className="flex-1 space-y-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-medium text-zinc-900">{alert.title}</p>
                  <Badge variant="secondary" className="shrink-0 text-xs">
                    {alert.severity}
                  </Badge>
                </div>

                <div className="flex items-center gap-3 text-xs text-zinc-500">
                  <span>{alert.source}</span>
                  <span>•</span>
                  <div className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {alert.time}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {maxItems && alerts.length > maxItems && (
        <div className="mt-4 text-center">
          <button className="text-sm font-medium text-zinc-700 hover:text-zinc-900">
            View all {alerts.length} alerts →
          </button>
        </div>
      )}
    </Card>
  );
}
