'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Radio,
  AlertTriangle,
  Truck,
  Thermometer,
  Wrench,
  Package,
  MapPin,
  Clock,
  TrendingUp,
  Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CommandCenter() {
  // Live operational events
  const liveEvents = [
    {
      id: '1',
      type: 'CRITICAL',
      category: 'COLD_CHAIN',
      title: 'Temperature Breach Detected',
      location: 'Warehouse 3 - Cold Room B',
      time: '2 mins ago',
      details: 'Temperature: 8.2°C (Threshold: 4°C)',
      status: 'ACTIVE',
      assignedTo: 'John Kepa'
    },
    {
      id: '2',
      type: 'HIGH',
      category: 'LOGISTICS',
      title: 'Shipment Delay - Route KB-04',
      location: 'En route to Port Moresby',
      time: '15 mins ago',
      details: 'Vehicle breakdown reported. ETA delayed by 3 hours',
      status: 'IN_PROGRESS',
      assignedTo: 'Transport Control'
    },
    {
      id: '3',
      type: 'HIGH',
      category: 'MAINTENANCE',
      title: 'Equipment Failure - Processing Line 2',
      location: 'Processing Plant - Kikori Hub',
      time: '28 mins ago',
      details: 'Conveyor belt motor failure. Production halted',
      status: 'IN_PROGRESS',
      assignedTo: 'Maintenance Team A'
    },
    {
      id: '4',
      type: 'MEDIUM',
      category: 'INVENTORY',
      title: 'Low Stock Alert - Premium Vanilla',
      location: 'Central Warehouse',
      time: '1 hour ago',
      details: 'Current stock: 120kg (Minimum: 500kg)',
      status: 'ACKNOWLEDGED',
      assignedTo: 'Procurement Team'
    },
    {
      id: '5',
      type: 'MEDIUM',
      category: 'PRODUCTION',
      title: 'Harvest Delay - Block A7',
      location: 'Plantation Site - Delta Region',
      time: '2 hours ago',
      details: 'Weather conditions affecting harvest schedule',
      status: 'ACKNOWLEDGED',
      assignedTo: 'Ag Operations'
    },
    {
      id: '6',
      type: 'LOW',
      category: 'QUALITY',
      title: 'Quality Check Pending',
      location: 'Processing Plant - Kikori Hub',
      time: '3 hours ago',
      details: 'Batch #KB-2024-089 awaiting final inspection',
      status: 'OPEN',
      assignedTo: 'QA Team'
    }
  ];

  // System health metrics
  const systemHealth = [
    { system: 'Production Management', status: 'OPERATIONAL', uptime: 99.8, lastCheck: '1 min ago' },
    { system: 'Fleet Management', status: 'OPERATIONAL', uptime: 99.5, lastCheck: '1 min ago' },
    { system: 'Warehouse Management', status: 'DEGRADED', uptime: 94.2, lastCheck: '2 mins ago' },
    { system: 'Cold Chain Monitoring', status: 'OPERATIONAL', uptime: 99.9, lastCheck: '30 secs ago' },
    { system: 'Asset Management', status: 'OPERATIONAL', uptime: 98.7, lastCheck: '1 min ago' },
    { system: 'Export Management', status: 'OPERATIONAL', uptime: 99.2, lastCheck: '2 mins ago' }
  ];

  // Active operations summary
  const operationsSummary = [
    { label: 'Active Shipments', value: 24, status: 'success', icon: <Truck className="h-5 w-5" /> },
    { label: 'Critical Alerts', value: 3, status: 'critical', icon: <AlertTriangle className="h-5 w-5" /> },
    { label: 'Maintenance Jobs', value: 7, status: 'warning', icon: <Wrench className="h-5 w-5" /> },
    { label: 'Cold Rooms Active', value: 12, status: 'success', icon: <Thermometer className="h-5 w-5" /> }
  ];

  const getSeverityColor = (type: string) => {
    switch (type) {
      case 'CRITICAL': return 'bg-red-500';
      case 'HIGH': return 'bg-orange-500';
      case 'MEDIUM': return 'bg-amber-500';
      default: return 'bg-blue-500';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OPERATIONAL': return 'text-emerald-600';
      case 'DEGRADED': return 'text-amber-600';
      case 'DOWN': return 'text-red-600';
      default: return 'text-zinc-600';
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ACTIVE': return 'destructive';
      case 'IN_PROGRESS': return 'default';
      case 'ACKNOWLEDGED': return 'secondary';
      default: return 'outline';
    }
  };

  return (
    <div className="min-h-screen bg-zinc-900">
      {/* Command Center Header */}
      <div className="border-b border-zinc-800 bg-zinc-950">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-500">
                <Radio className="h-7 w-7 text-white animate-pulse" />
              </div>
              <div>
                <h1 className="text-2xl font-bold tracking-tight text-white">
                  Command Center
                </h1>
                <p className="text-sm text-zinc-400 mt-1">
                  Live operational monitoring and event management
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="outline" className="px-3 py-1.5 border-emerald-500 text-emerald-400">
                <Activity className="h-3 w-3 mr-1.5" />
                6 Systems Online
              </Badge>
              <div className="text-sm text-zinc-400">
                Live Monitoring Active
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-6">
        {/* Operations Summary */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {operationsSummary.map((item, index) => (
            <Card key={index} className={cn(
              'p-6 border-zinc-800 bg-zinc-900/50',
              item.status === 'critical' && 'border-red-500/50',
              item.status === 'warning' && 'border-amber-500/50',
              item.status === 'success' && 'border-emerald-500/50'
            )}>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-zinc-400">{item.label}</p>
                  <p className={cn(
                    'text-3xl font-bold mt-2',
                    item.status === 'critical' && 'text-red-400',
                    item.status === 'warning' && 'text-amber-400',
                    item.status === 'success' && 'text-emerald-400'
                  )}>{item.value}</p>
                </div>
                <div className="text-zinc-400">{item.icon}</div>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Live Events Feed */}
          <div className="lg:col-span-2">
            <Card className="border-zinc-800 bg-zinc-900/50">
              <div className="border-b border-zinc-800 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">Live Events</h3>
                  <Badge variant="outline" className="border-zinc-700 text-zinc-300">
                    {liveEvents.length} Active
                  </Badge>
                </div>
              </div>

              <div className="p-6 space-y-3 max-h-[600px] overflow-y-auto">
                {liveEvents.map((event) => (
                  <div
                    key={event.id}
                    className="rounded-lg border border-zinc-800 bg-zinc-950/50 p-4 hover:border-zinc-700 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className={cn('rounded-full p-2', getSeverityColor(event.type))}>
                        <AlertTriangle className="h-4 w-4 text-white" />
                      </div>

                      <div className="flex-1 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-semibold text-white">{event.title}</h4>
                            <div className="flex items-center gap-3 mt-1 text-xs text-zinc-400">
                              <div className="flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {event.location}
                              </div>
                              <div className="flex items-center gap-1">
                                <Clock className="h-3 w-3" />
                                {event.time}
                              </div>
                            </div>
                          </div>
                          <Badge variant={getStatusBadge(event.status) as 'destructive' | 'default' | 'secondary' | 'outline'}>
                            {event.status}
                          </Badge>
                        </div>

                        <p className="text-sm text-zinc-300">{event.details}</p>

                        <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
                          <span className="text-xs text-zinc-400">
                            Assigned to: <span className="text-zinc-300 font-medium">{event.assignedTo}</span>
                          </span>
                          <button className="text-xs text-blue-400 hover:text-blue-300">
                            View Details →
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* System Health */}
          <div>
            <Card className="border-zinc-800 bg-zinc-900/50">
              <div className="border-b border-zinc-800 p-6">
                <h3 className="text-lg font-semibold text-white">System Health</h3>
              </div>

              <div className="p-6 space-y-3">
                {systemHealth.map((system, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-zinc-300">{system.system}</span>
                      <span className={cn('text-xs font-semibold', getStatusColor(system.status))}>
                        {system.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-zinc-800 overflow-hidden">
                        <div
                          className={cn(
                            'h-full',
                            system.uptime >= 99 ? 'bg-emerald-500' : system.uptime >= 95 ? 'bg-amber-500' : 'bg-red-500'
                          )}
                          style={{ width: `${system.uptime}%` }}
                        />
                      </div>
                      <span className="text-xs text-zinc-500 w-12 text-right">{system.uptime}%</span>
                    </div>
                    <p className="text-xs text-zinc-500">Last check: {system.lastCheck}</p>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="border-zinc-800 bg-zinc-900/50 mt-6">
              <div className="border-b border-zinc-800 p-6">
                <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
              </div>
              <div className="p-6 space-y-2">
                <button className="w-full py-2 px-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm transition-colors">
                  Create Incident
                </button>
                <button className="w-full py-2 px-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm transition-colors">
                  View All Alerts
                </button>
                <button className="w-full py-2 px-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm transition-colors">
                  Fleet Status
                </button>
                <button className="w-full py-2 px-4 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm transition-colors">
                  Export Report
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
