'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Plug,
  CheckCircle2,
  AlertCircle,
  XCircle,
  Clock,
  Database,
  Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Integrations() {
  const integrations = [
    {
      id: '1',
      name: 'Landowner & Legal Management System',
      code: 'LLMS',
      endpoint: 'https://api-llms.kikori.pg',
      status: 'ACTIVE',
      lastSync: '2 mins ago',
      syncFrequency: 'Every 5 mins',
      recordsToday: 1247,
      successRate: 99.8,
      dataDomains: ['Landowner Groups', 'Legal Entities', 'Contracts']
    },
    {
      id: '2',
      name: 'Agriculture & Aquaculture Production',
      code: 'AAPMS',
      endpoint: 'https://api-aapms.kikori.pg',
      status: 'ACTIVE',
      lastSync: '1 min ago',
      syncFrequency: 'Every 10 mins',
      recordsToday: 3421,
      successRate: 99.5,
      dataDomains: ['Production Data', 'Harvest Records', 'Farm Sites']
    },
    {
      id: '3',
      name: 'Logistics & Fleet Management',
      code: 'LFTMS',
      endpoint: 'https://api-lftms.kikori.pg',
      status: 'ACTIVE',
      lastSync: '3 mins ago',
      syncFrequency: 'Real-time',
      recordsToday: 2156,
      successRate: 98.9,
      dataDomains: ['Shipments', 'Fleet Status', 'Routes']
    },
    {
      id: '4',
      name: 'Warehouse & Cold Chain Management',
      code: 'WCCMS',
      endpoint: 'https://api-wccms.kikori.pg',
      status: 'DEGRADED',
      lastSync: '15 mins ago',
      syncFrequency: 'Every 5 mins',
      recordsToday: 1834,
      successRate: 94.2,
      dataDomains: ['Inventory', 'Cold Room Data', 'Stock Movements']
    },
    {
      id: '5',
      name: 'Asset & Maintenance Management',
      code: 'EAMMS',
      endpoint: 'https://api-eamms.kikori.pg',
      status: 'ACTIVE',
      lastSync: '5 mins ago',
      syncFrequency: 'Every 15 mins',
      recordsToday: 876,
      successRate: 99.1,
      dataDomains: ['Assets', 'Work Orders', 'Maintenance Records']
    },
    {
      id: '6',
      name: 'Export & Market Linkage',
      code: 'ESMLMS',
      endpoint: 'https://api-esmlms.kikori.pg',
      status: 'ACTIVE',
      lastSync: '8 mins ago',
      syncFrequency: 'Every 30 mins',
      recordsToday: 543,
      successRate: 99.7,
      dataDomains: ['Export Orders', 'Market Data', 'Buyer Information']
    },
    {
      id: '7',
      name: 'Drone & IoT Monitoring',
      code: 'DIRMMS',
      endpoint: 'https://api-dirmms.kikori.pg',
      status: 'ACTIVE',
      lastSync: '1 min ago',
      syncFrequency: 'Real-time',
      recordsToday: 8934,
      successRate: 97.3,
      dataDomains: ['Sensor Data', 'Drone Telemetry', 'Environmental Data']
    },
    {
      id: '8',
      name: 'Corporate ERP / Finance',
      code: 'COTS-ERP',
      endpoint: 'https://api-erp.kikori.pg',
      status: 'ACTIVE',
      lastSync: '12 mins ago',
      syncFrequency: 'Every 1 hour',
      recordsToday: 234,
      successRate: 99.9,
      dataDomains: ['Financial Data', 'GL Accounts', 'Cost Centers']
    }
  ];

  const syncLogs = [
    {
      timestamp: '14:23:45',
      integration: 'AAPMS',
      status: 'SUCCESS',
      records: 127,
      duration: '2.3s'
    },
    {
      timestamp: '14:22:30',
      integration: 'LFTMS',
      status: 'SUCCESS',
      records: 89,
      duration: '1.8s'
    },
    {
      timestamp: '14:20:15',
      integration: 'WCCMS',
      status: 'PARTIAL',
      records: 45,
      duration: '5.2s'
    },
    {
      timestamp: '14:18:00',
      integration: 'LLMS',
      status: 'SUCCESS',
      records: 234,
      duration: '3.1s'
    },
    {
      timestamp: '14:15:45',
      integration: 'DIRMMS',
      status: 'SUCCESS',
      records: 1247,
      duration: '4.7s'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ACTIVE':
        return <CheckCircle2 className="h-5 w-5 text-emerald-500" />;
      case 'DEGRADED':
        return <AlertCircle className="h-5 w-5 text-amber-500" />;
      case 'DOWN':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <Clock className="h-5 w-5 text-zinc-400" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'SUCCESS':
        return 'default';
      case 'PARTIAL':
        return 'secondary';
      case 'FAILED':
        return 'destructive';
      default:
        return 'outline';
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
                Integration Hub
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                System integration monitoring and data exchange control
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="bg-emerald-50 border-emerald-200 text-emerald-700">
                <Activity className="h-3 w-3 mr-1.5" />
                7 of 8 Systems Active
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="p-6 border-emerald-200 bg-emerald-50">
            <p className="text-sm text-emerald-700 mb-2">Active Integrations</p>
            <p className="text-3xl font-bold text-emerald-900">7 / 8</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-zinc-600 mb-2">Records Today</p>
            <p className="text-3xl font-bold text-zinc-900">19,245</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-zinc-600 mb-2">Avg Success Rate</p>
            <p className="text-3xl font-bold text-zinc-900">98.5%</p>
          </Card>
          <Card className="p-6">
            <p className="text-sm text-zinc-600 mb-2">Syncs Today</p>
            <p className="text-3xl font-bold text-zinc-900">1,247</p>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Integration Status */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-lg font-semibold text-zinc-900">System Integrations</h3>
            {integrations.map((integration) => (
              <Card key={integration.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-zinc-100 rounded-lg">
                      <Database className="h-6 w-6 text-zinc-600" />
                    </div>
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <h4 className="font-semibold text-zinc-900">{integration.name}</h4>
                        {getStatusIcon(integration.status)}
                      </div>
                      <p className="text-sm text-zinc-500 mb-2">{integration.endpoint}</p>
                      <div className="flex flex-wrap gap-2">
                        {integration.dataDomains.map((domain, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-zinc-100 text-xs font-medium text-zinc-700 rounded"
                          >
                            {domain}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Badge variant={integration.status === 'ACTIVE' ? 'default' : 'secondary'}>
                    {integration.status}
                  </Badge>
                </div>

                <div className="grid grid-cols-4 gap-4 pt-4 border-t border-zinc-200">
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Last Sync</p>
                    <p className="text-sm font-semibold text-zinc-900">{integration.lastSync}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Frequency</p>
                    <p className="text-sm font-semibold text-zinc-900">{integration.syncFrequency}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Records Today</p>
                    <p className="text-sm font-semibold text-zinc-900">{integration.recordsToday.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1">Success Rate</p>
                    <div className="flex items-center gap-2">
                      <p className={cn(
                        'text-sm font-semibold',
                        integration.successRate >= 99 ? 'text-emerald-600' :
                        integration.successRate >= 95 ? 'text-amber-600' : 'text-red-600'
                      )}>
                        {integration.successRate}%
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Sync Activity Log */}
          <div>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-zinc-900">Recent Sync Activity</h3>
                <Activity className="h-4 w-4 text-zinc-400" />
              </div>

              <div className="space-y-3">
                {syncLogs.map((log, index) => (
                  <div key={index} className="pb-3 border-b border-zinc-200 last:border-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm font-mono font-medium text-zinc-900">{log.integration}</span>
                      <Badge
                        variant={getStatusBadge(log.status) as 'default' | 'secondary' | 'destructive' | 'outline'}
                        className="text-xs"
                      >
                        {log.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-xs text-zinc-500">
                      <span>{log.timestamp}</span>
                      <span>{log.records} records</span>
                    </div>
                    <div className="text-xs text-zinc-400 mt-1">
                      Duration: {log.duration}
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full mt-4 py-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
                View Full Log →
              </button>
            </Card>

            <Card className="p-6 mt-6">
              <h3 className="text-lg font-semibold text-zinc-900 mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <button className="w-full py-2 px-4 bg-zinc-900 hover:bg-zinc-800 text-white rounded-lg text-sm transition-colors">
                  Force Sync All
                </button>
                <button className="w-full py-2 px-4 border border-zinc-300 hover:bg-zinc-50 text-zinc-900 rounded-lg text-sm transition-colors">
                  Integration Settings
                </button>
                <button className="w-full py-2 px-4 border border-zinc-300 hover:bg-zinc-50 text-zinc-900 rounded-lg text-sm transition-colors">
                  Download Logs
                </button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
