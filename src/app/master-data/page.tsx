'use client';

import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Database,
  Building2,
  MapPin,
  Package,
  Users,
  Truck,
  CheckCircle2,
  AlertCircle,
  RefreshCw
} from 'lucide-react';

export default function MasterData() {
  const entityTypes = [
    { type: 'Sites & Hubs', count: 47, icon: <MapPin className="h-5 w-5" />, status: 'healthy' },
    { type: 'Business Units', count: 12, icon: <Building2 className="h-5 w-5" />, status: 'healthy' },
    { type: 'Products & SKUs', count: 1247, icon: <Package className="h-5 w-5" />, status: 'healthy' },
    { type: 'Suppliers', count: 156, icon: <Truck className="h-5 w-5" />, status: 'healthy' },
    { type: 'Customers', count: 89, icon: <Users className="h-5 w-5" />, status: 'healthy' },
    { type: 'Assets', count: 334, icon: <Database className="h-5 w-5" />, status: 'needs-attention' }
  ];

  const recentSyncs = [
    {
      entity: 'Sites & Hubs',
      source: 'Warehouse Management',
      timestamp: '5 mins ago',
      records: 47,
      status: 'SUCCESS'
    },
    {
      entity: 'Products',
      source: 'Production Management',
      timestamp: '12 mins ago',
      records: 234,
      status: 'SUCCESS'
    },
    {
      entity: 'Assets',
      source: 'Asset Management',
      timestamp: '18 mins ago',
      records: 12,
      status: 'PARTIAL'
    },
    {
      entity: 'Suppliers',
      source: 'Procurement System',
      timestamp: '25 mins ago',
      records: 8,
      status: 'SUCCESS'
    }
  ];

  const masterRecords = [
    {
      id: 'ME-0001',
      type: 'SITE',
      code: 'KKR-HUB-01',
      name: 'Kikori Central Hub',
      source: 'Warehouse Management',
      status: 'ACTIVE',
      lastSync: '2024-03-15 14:23:00'
    },
    {
      id: 'ME-0002',
      type: 'PRODUCT',
      code: 'PRD-VAN-001',
      name: 'Premium Vanilla Extract',
      source: 'Production Management',
      status: 'ACTIVE',
      lastSync: '2024-03-15 14:15:00'
    },
    {
      id: 'ME-0003',
      type: 'SUPPLIER',
      code: 'SUP-LOC-042',
      name: 'Delta Local Services Ltd',
      source: 'Procurement System',
      status: 'ACTIVE',
      lastSync: '2024-03-15 14:10:00'
    },
    {
      id: 'ME-0004',
      type: 'ASSET',
      code: 'AST-TRK-127',
      name: 'Refrigerated Truck #127',
      source: 'Fleet Management',
      status: 'ACTIVE',
      lastSync: '2024-03-15 14:05:00'
    },
    {
      id: 'ME-0005',
      type: 'CUSTOMER',
      code: 'CUS-EXP-018',
      name: 'Pacific Foods International',
      source: 'Export Management',
      status: 'ACTIVE',
      lastSync: '2024-03-15 13:58:00'
    }
  ];

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
                Enterprise Master Data Management
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                Centralized source of truth for enterprise entities
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline">
                <Database className="h-3 w-3 mr-1.5" />
                1,885 Master Records
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-6">
        {/* Entity Type Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {entityTypes.map((entity, index) => (
            <Card key={index} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-zinc-100 rounded-lg text-zinc-600">
                    {entity.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-zinc-900">{entity.type}</h3>
                    <p className="text-2xl font-bold text-zinc-900 mt-1">{entity.count}</p>
                  </div>
                </div>
                {entity.status === 'healthy' ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                ) : (
                  <AlertCircle className="h-5 w-5 text-amber-500" />
                )}
              </div>
              <div className="text-xs text-zinc-500">
                Last sync: 5 mins ago
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Syncs */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-zinc-900">Recent Syncs</h3>
              <RefreshCw className="h-4 w-4 text-zinc-400" />
            </div>
            <div className="space-y-3">
              {recentSyncs.map((sync, index) => (
                <div key={index} className="pb-3 border-b border-zinc-200 last:border-0">
                  <div className="flex items-start justify-between mb-1">
                    <span className="text-sm font-medium text-zinc-900">{sync.entity}</span>
                    <Badge
                      variant={sync.status === 'SUCCESS' ? 'default' : 'secondary'}
                      className="text-xs"
                    >
                      {sync.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-zinc-500">{sync.source}</p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs text-zinc-500">{sync.records} records</span>
                    <span className="text-xs text-zinc-400">{sync.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Master Records Table */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-zinc-900">Master Records</h3>
                <p className="text-sm text-zinc-500">Consolidated enterprise entities</p>
              </div>

              <Tabs defaultValue="all">
                <TabsList>
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="sites">Sites</TabsTrigger>
                  <TabsTrigger value="products">Products</TabsTrigger>
                  <TabsTrigger value="suppliers">Suppliers</TabsTrigger>
                  <TabsTrigger value="assets">Assets</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-4">
                  <div className="space-y-2">
                    {masterRecords.map((record) => (
                      <div
                        key={record.id}
                        className="flex items-center justify-between p-3 rounded-lg border border-zinc-200 hover:bg-zinc-50"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <Badge variant="outline" className="text-xs">
                              {record.type}
                            </Badge>
                            <span className="font-mono text-xs text-zinc-500">{record.code}</span>
                          </div>
                          <h4 className="font-semibold text-zinc-900 text-sm">{record.name}</h4>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-xs text-zinc-500">Source: {record.source}</span>
                            <span className="text-xs text-zinc-400">•</span>
                            <span className="text-xs text-zinc-500">Synced: {record.lastSync}</span>
                          </div>
                        </div>
                        <Badge variant={record.status === 'ACTIVE' ? 'default' : 'secondary'}>
                          {record.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="sites" className="mt-4">
                  <p className="text-sm text-zinc-500 text-center py-8">Sites filtered view</p>
                </TabsContent>

                <TabsContent value="products" className="mt-4">
                  <p className="text-sm text-zinc-500 text-center py-8">Products filtered view</p>
                </TabsContent>

                <TabsContent value="suppliers" className="mt-4">
                  <p className="text-sm text-zinc-500 text-center py-8">Suppliers filtered view</p>
                </TabsContent>

                <TabsContent value="assets" className="mt-4">
                  <p className="text-sm text-zinc-500 text-center py-8">Assets filtered view</p>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
