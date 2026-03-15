'use client';

import { KPICard } from '@/components/kpi-card';
import { AlertList } from '@/components/alert-list';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import {
  Tractor,
  Truck,
  Package,
  Wrench,
  ShoppingCart,
  TrendingUp,
  Users,
  MapPin,
  Activity,
  DollarSign
} from 'lucide-react';

export default function ExecutiveDashboard() {
  // Sample KPI data
  const kpis = [
    {
      label: 'Total Production',
      value: '42,850',
      unit: 'MT',
      target: 45000,
      trend: 'up' as const,
      change: 12.5,
      status: 'success' as const,
      icon: <Tractor className="h-5 w-5" />
    },
    {
      label: 'Active Shipments',
      value: '127',
      trend: 'up' as const,
      change: 8.2,
      status: 'success' as const,
      icon: <Truck className="h-5 w-5" />
    },
    {
      label: 'Inventory Health',
      value: '94%',
      target: 95,
      trend: 'down' as const,
      change: 2.1,
      status: 'warning' as const,
      icon: <Package className="h-5 w-5" />
    },
    {
      label: 'Equipment Uptime',
      value: '87%',
      target: 90,
      trend: 'down' as const,
      change: 5.3,
      status: 'critical' as const,
      icon: <Wrench className="h-5 w-5" />
    },
    {
      label: 'Export Value',
      value: '$2.4M',
      trend: 'up' as const,
      change: 15.7,
      status: 'success' as const,
      icon: <DollarSign className="h-5 w-5" />
    },
    {
      label: 'National Content',
      value: '68%',
      target: 70,
      trend: 'up' as const,
      change: 4.2,
      status: 'success' as const,
      icon: <Users className="h-5 w-5" />
    }
  ];

  // Sample alerts
  const alerts = [
    {
      id: '1',
      severity: 'CRITICAL' as const,
      title: 'Cold Storage Temperature Breach - Warehouse 3',
      source: 'Cold Chain System',
      time: '5 mins ago',
      status: 'ACTIVE'
    },
    {
      id: '2',
      severity: 'HIGH' as const,
      title: 'Delayed Shipment - Route KB-04',
      source: 'Fleet Management',
      time: '23 mins ago',
      status: 'ACTIVE'
    },
    {
      id: '3',
      severity: 'MEDIUM' as const,
      title: 'Low Stock Alert - Premium Vanilla',
      source: 'Inventory System',
      time: '1 hour ago',
      status: 'ACTIVE'
    },
    {
      id: '4',
      severity: 'HIGH' as const,
      title: 'Equipment Maintenance Overdue - Asset #A-1247',
      source: 'Asset Management',
      time: '2 hours ago',
      status: 'ACTIVE'
    }
  ];

  // Production trend data
  const productionData = [
    { month: 'Jan', production: 3200, target: 3500, harvest: 3100 },
    { month: 'Feb', production: 3400, target: 3500, harvest: 3250 },
    { month: 'Mar', production: 3800, target: 3500, harvest: 3650 },
    { month: 'Apr', production: 3600, target: 3750, harvest: 3500 },
    { month: 'May', production: 4100, target: 4000, harvest: 3950 },
    { month: 'Jun', production: 4500, target: 4000, harvest: 4300 }
  ];

  // Export markets data
  const exportData = [
    { name: 'Asia-Pacific', value: 42, revenue: 1020000 },
    { name: 'Europe', value: 28, revenue: 672000 },
    { name: 'North America', value: 18, revenue: 432000 },
    { name: 'Middle East', value: 12, revenue: 288000 }
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];

  // Operational metrics
  const operationalData = [
    { category: 'Agriculture', sites: 24, active: 22, efficiency: 92 },
    { category: 'Aquaculture', sites: 8, active: 8, efficiency: 100 },
    { category: 'Processing', sites: 6, active: 5, efficiency: 83 },
    { category: 'Logistics', sites: 15, active: 14, efficiency: 93 },
    { category: 'Warehousing', sites: 12, active: 11, efficiency: 92 }
  ];

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
                Executive Dashboard
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                Regional intelligence overview and strategic KPIs
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="px-3 py-1">
                <Activity className="h-3 w-3 mr-1.5" />
                All Systems Operational
              </Badge>
              <div className="text-sm text-zinc-500">
                Last updated: Just now
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-8">
        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kpis.map((kpi, index) => (
            <KPICard key={index} {...kpi} />
          ))}
        </div>

        {/* Main Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Production Trend */}
          <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow border-2">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-zinc-900">Production Performance</h3>
              <p className="text-sm text-zinc-500">Monthly production vs targets</p>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={productionData}>
                <defs>
                  <linearGradient id="colorProduction" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="colorHarvest" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.6}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e4e4e7" />
                <XAxis dataKey="month" stroke="#71717a" fontSize={12} />
                <YAxis stroke="#71717a" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#fff',
                    border: '1px solid #e4e4e7',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                  }}
                />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="production"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorProduction)"
                  name="Production (MT)"
                />
                <Area
                  type="monotone"
                  dataKey="harvest"
                  stroke="#10b981"
                  strokeWidth={2}
                  fillOpacity={1}
                  fill="url(#colorHarvest)"
                  name="Harvest (MT)"
                />
                <Line
                  type="monotone"
                  dataKey="target"
                  stroke="#ef4444"
                  strokeWidth={3}
                  strokeDasharray="5 5"
                  name="Target (MT)"
                  dot={{ fill: '#ef4444', r: 4 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </Card>

          {/* Export Markets */}
          <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow border-2">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-zinc-900">Export Markets Distribution</h3>
              <p className="text-sm text-zinc-500">Revenue by destination market</p>
            </div>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={exportData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${((percent || 0) * 100).toFixed(0)}%`}
                    outerRadius={110}
                    innerRadius={60}
                    fill="#8884d8"
                    dataKey="value"
                    paddingAngle={3}
                  >
                    {exportData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                        stroke="#fff"
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value: any, name: any, props: any) => [
                      `$${(props.payload.revenue / 1000).toFixed(0)}K`,
                      name
                    ]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Operational Overview and Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Operational Sites */}
          <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow border-2">
            <div className="mb-4">
              <h3 className="text-lg font-semibold text-zinc-900">Operational Sites Status</h3>
              <p className="text-sm text-zinc-500">Real-time site activity and efficiency</p>
            </div>
            <div className="space-y-3">
              {operationalData.map((item, index) => (
                <div key={index} className="flex items-center justify-between p-4 rounded-lg border-2 border-zinc-200 bg-gradient-to-r from-white to-zinc-50 shadow-md hover:shadow-lg transition-all">
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      'p-2 rounded-lg',
                      item.efficiency >= 90 ? 'bg-emerald-100' : 'bg-amber-100'
                    )}>
                      <MapPin className={cn(
                        'h-5 w-5',
                        item.efficiency >= 90 ? 'text-emerald-600' : 'text-amber-600'
                      )} />
                    </div>
                    <div>
                      <p className="font-semibold text-zinc-900">{item.category}</p>
                      <p className="text-xs text-zinc-600">{item.active} of {item.sites} active</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className={cn(
                        'text-sm font-bold',
                        item.efficiency >= 90 ? 'text-emerald-600' : 'text-amber-600'
                      )}>{item.efficiency}%</p>
                      <p className="text-xs text-zinc-500">Efficiency</p>
                    </div>
                    <div className="h-3 w-24 rounded-full bg-zinc-200 overflow-hidden shadow-inner">
                      <div
                        className={cn(
                          'h-full transition-all shadow-md',
                          item.efficiency >= 90 ? 'bg-gradient-to-r from-emerald-500 to-emerald-600' : 'bg-gradient-to-r from-amber-500 to-amber-600'
                        )}
                        style={{ width: `${item.efficiency}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Active Alerts */}
          <AlertList alerts={alerts} maxItems={5} />
        </div>

        {/* Quick Stats */}
        <Card className="p-6 shadow-lg hover:shadow-xl transition-shadow border-2">
          <h3 className="text-lg font-semibold text-zinc-900 mb-4">Cross-System Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200 shadow-md hover:shadow-lg transition-all">
              <p className="text-2xl font-bold text-blue-700">89</p>
              <p className="text-sm text-blue-600">Active Farms</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200 shadow-md hover:shadow-lg transition-all">
              <p className="text-2xl font-bold text-purple-700">234</p>
              <p className="text-sm text-purple-600">Fleet Vehicles</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-emerald-50 to-emerald-100 border-2 border-emerald-200 shadow-md hover:shadow-lg transition-all">
              <p className="text-2xl font-bold text-emerald-700">1,247</p>
              <p className="text-sm text-emerald-600">SKUs in Inventory</p>
            </div>
            <div className="text-center p-4 rounded-lg bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200 shadow-md hover:shadow-lg transition-all">
              <p className="text-2xl font-bold text-orange-700">42</p>
              <p className="text-sm text-orange-600">Export Partners</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
