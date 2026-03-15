'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Bell,
  AlertTriangle,
  AlertCircle,
  Info,
  CheckCircle2,
  Clock,
  MapPin,
  TrendingUp
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AlertsManagement() {
  const alertsSummary = [
    { severity: 'CRITICAL', count: 3, color: 'bg-red-500', change: '+1' },
    { severity: 'HIGH', count: 12, color: 'bg-orange-500', change: '+4' },
    { severity: 'MEDIUM', count: 28, color: 'bg-amber-500', change: '-2' },
    { severity: 'LOW', count: 45, color: 'bg-blue-500', change: '+7' }
  ];

  const activeAlerts = [
    {
      id: 'ALT-2024-001',
      severity: 'CRITICAL',
      rule: 'Cold Storage Temperature Breach',
      source: 'Warehouse Management',
      site: 'Warehouse 3 - Cold Room B',
      triggered: '15 mins ago',
      currentValue: 8.2,
      threshold: 4,
      unit: '°C',
      status: 'ACTIVE',
      assignedTo: 'Operations Team'
    },
    {
      id: 'ALT-2024-002',
      severity: 'CRITICAL',
      rule: 'Equipment Failure Alert',
      source: 'Asset Management',
      site: 'Processing Plant - Kikori Hub',
      triggered: '28 mins ago',
      currentValue: null,
      threshold: null,
      unit: null,
      status: 'ACKNOWLEDGED',
      assignedTo: 'Maintenance Team'
    },
    {
      id: 'ALT-2024-003',
      severity: 'HIGH',
      rule: 'Shipment Delay Alert',
      source: 'Fleet Management',
      site: 'Route KB-04',
      triggered: '1 hour ago',
      currentValue: 180,
      threshold: 120,
      unit: 'mins',
      status: 'IN_PROGRESS',
      assignedTo: 'Logistics Control'
    },
    {
      id: 'ALT-2024-004',
      severity: 'HIGH',
      rule: 'Low Stock Alert',
      source: 'Inventory System',
      site: 'Central Warehouse',
      triggered: '2 hours ago',
      currentValue: 120,
      threshold: 500,
      unit: 'kg',
      status: 'ACKNOWLEDGED',
      assignedTo: 'Procurement Team'
    },
    {
      id: 'ALT-2024-005',
      severity: 'MEDIUM',
      rule: 'Maintenance Overdue',
      source: 'Asset Management',
      site: 'Fleet Vehicle #A-127',
      triggered: '4 hours ago',
      currentValue: 7,
      threshold: 5,
      unit: 'days',
      status: 'ACTIVE',
      assignedTo: 'Maintenance Team'
    }
  ];

  const alertRules = [
    {
      id: 'RULE-001',
      name: 'Cold Storage Temperature Breach',
      metric: 'Temperature',
      condition: 'Greater than',
      threshold: 4,
      unit: '°C',
      severity: 'CRITICAL',
      status: 'ACTIVE',
      triggersToday: 3
    },
    {
      id: 'RULE-002',
      name: 'Low Stock Alert',
      metric: 'Stock Level',
      condition: 'Less than',
      threshold: 500,
      unit: 'units',
      severity: 'HIGH',
      status: 'ACTIVE',
      triggersToday: 12
    },
    {
      id: 'RULE-003',
      name: 'Shipment Delay',
      metric: 'Delay Time',
      condition: 'Greater than',
      threshold: 120,
      unit: 'mins',
      severity: 'HIGH',
      status: 'ACTIVE',
      triggersToday: 8
    },
    {
      id: 'RULE-004',
      name: 'Equipment Downtime',
      metric: 'Downtime Duration',
      condition: 'Greater than',
      threshold: 30,
      unit: 'mins',
      severity: 'CRITICAL',
      status: 'ACTIVE',
      triggersToday: 2
    }
  ];

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return <AlertTriangle className="h-4 w-4" />;
      case 'HIGH':
        return <AlertCircle className="h-4 w-4" />;
      case 'MEDIUM':
        return <Bell className="h-4 w-4" />;
      default:
        return <Info className="h-4 w-4" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'CRITICAL':
        return 'bg-red-500';
      case 'HIGH':
        return 'bg-orange-500';
      case 'MEDIUM':
        return 'bg-amber-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
                Alert Management Center
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                Enterprise-wide threshold monitoring and exception management
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="destructive" className="px-3 py-1.5">
                <Bell className="h-3 w-3 mr-1.5" />
                88 Active Alerts
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {alertsSummary.map((item, index) => (
            <Card key={index} className={cn('p-6 border-l-4', `border-l-${item.color}`)}>
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm text-zinc-600">{item.severity}</p>
                  <p className="text-3xl font-bold text-zinc-900 mt-1">{item.count}</p>
                </div>
                <div className={cn('p-2 rounded-lg text-white', item.color)}>
                  {getSeverityIcon(item.severity)}
                </div>
              </div>
              <div className="flex items-center gap-1 text-xs">
                <TrendingUp className={cn(
                  'h-3 w-3',
                  item.change.startsWith('+') ? 'text-red-500' : 'text-emerald-500'
                )} />
                <span className={cn(
                  'font-medium',
                  item.change.startsWith('+') ? 'text-red-600' : 'text-emerald-600'
                )}>
                  {item.change}
                </span>
                <span className="text-zinc-500">from yesterday</span>
              </div>
            </Card>
          ))}
        </div>

        {/* Main Content */}
        <Tabs defaultValue="active" className="w-full">
          <TabsList>
            <TabsTrigger value="active">Active Alerts</TabsTrigger>
            <TabsTrigger value="rules">Alert Rules</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="mt-6">
            <Card className="p-6">
              <div className="space-y-3">
                {activeAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className="rounded-lg border border-zinc-200 bg-white p-4 hover:border-zinc-300 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn('rounded-full p-2', getSeverityColor(alert.severity))}>
                        {getSeverityIcon(alert.severity)}
                        <span className="sr-only">{alert.severity}</span>
                      </div>

                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <h4 className="font-semibold text-zinc-900">{alert.rule}</h4>
                              <Badge variant="outline" className="text-xs">
                                {alert.id}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-zinc-500">
                              <span>{alert.source}</span>
                              <span>•</span>
                              <div className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {alert.site}
                              </div>
                              <span>•</span>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {alert.triggered}
                              </div>
                            </div>
                          </div>
                          <Badge variant={
                            alert.status === 'ACTIVE' ? 'destructive' :
                            alert.status === 'ACKNOWLEDGED' ? 'secondary' : 'default'
                          }>
                            {alert.status}
                          </Badge>
                        </div>

                        {alert.currentValue !== null && (
                          <div className="flex items-center gap-4 text-sm">
                            <div>
                              <span className="text-zinc-500">Current: </span>
                              <span className="font-bold text-red-600">
                                {alert.currentValue} {alert.unit}
                              </span>
                            </div>
                            <div>
                              <span className="text-zinc-500">Threshold: </span>
                              <span className="font-medium text-zinc-700">
                                {alert.threshold} {alert.unit}
                              </span>
                            </div>
                          </div>
                        )}

                        <div className="flex items-center justify-between pt-2 border-t border-zinc-200">
                          <span className="text-xs text-zinc-500">
                            Assigned to: <span className="text-zinc-700 font-medium">{alert.assignedTo}</span>
                          </span>
                          <div className="flex gap-2">
                            {alert.status === 'ACTIVE' && (
                              <button className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                                Acknowledge
                              </button>
                            )}
                            <button className="text-xs text-zinc-600 hover:text-zinc-700 font-medium">
                              Details →
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="rules" className="mt-6">
            <Card className="p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-zinc-900">Alert Rules Configuration</h3>
                <button className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-sm">
                  Create New Rule
                </button>
              </div>

              <div className="space-y-3">
                {alertRules.map((rule) => (
                  <div
                    key={rule.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-zinc-200 bg-white"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-zinc-900">{rule.name}</h4>
                        <Badge variant="outline" className="text-xs">{rule.id}</Badge>
                        <Badge variant={rule.severity === 'CRITICAL' ? 'destructive' : 'default'}>
                          {rule.severity}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-4 gap-4 text-sm">
                        <div>
                          <span className="text-zinc-500">Metric: </span>
                          <span className="font-medium text-zinc-900">{rule.metric}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500">Condition: </span>
                          <span className="font-medium text-zinc-900">{rule.condition}</span>
                        </div>
                        <div>
                          <span className="text-zinc-500">Threshold: </span>
                          <span className="font-medium text-zinc-900">
                            {rule.threshold} {rule.unit}
                          </span>
                        </div>
                        <div>
                          <span className="text-zinc-500">Triggers Today: </span>
                          <span className="font-bold text-red-600">{rule.triggersToday}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <Badge variant={rule.status === 'ACTIVE' ? 'default' : 'secondary'}>
                        {rule.status}
                      </Badge>
                      <button className="text-sm text-blue-600 hover:text-blue-700">
                        Edit
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="mt-6">
            <Card className="p-6">
              <p className="text-center text-zinc-500 py-12">Alert history view</p>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <Card className="p-6">
              <p className="text-center text-zinc-500 py-12">Alert settings and configuration</p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
