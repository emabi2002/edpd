'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  Database,
  Plug,
  Warehouse,
  Map,
  BarChart3,
  Radio,
  Bell,
  FileText,
  TrendingUp,
  Users,
  Shield,
  Settings,
  Activity
} from 'lucide-react';

const navigation = [
  {
    name: 'Executive Dashboard',
    href: '/',
    icon: LayoutDashboard,
    description: 'High-level overview and KPIs'
  },
  {
    name: 'Command Center',
    href: '/command-center',
    icon: Radio,
    description: 'Live operational monitoring'
  },
  {
    name: 'GIS Intelligence',
    href: '/gis',
    icon: Map,
    description: 'Geospatial visualization'
  },
  {
    name: 'Analytics',
    href: '/analytics',
    icon: BarChart3,
    description: 'Data warehouse & reporting'
  },
  {
    name: 'Master Data',
    href: '/master-data',
    icon: Database,
    description: 'Enterprise master data'
  },
  {
    name: 'Integrations',
    href: '/integrations',
    icon: Plug,
    description: 'System integration hub'
  },
  {
    name: 'Alerts',
    href: '/alerts',
    icon: Bell,
    description: 'Alert management'
  },
  {
    name: 'Reports',
    href: '/reports',
    icon: FileText,
    description: 'Report library'
  },
  {
    name: 'Forecasting',
    href: '/forecasting',
    icon: TrendingUp,
    description: 'Planning & scenarios'
  },
  {
    name: 'Stakeholder Views',
    href: '/stakeholder-views',
    icon: Users,
    description: 'Multi-audience dashboards'
  },
  {
    name: 'Data Quality',
    href: '/data-quality',
    icon: Shield,
    description: 'Governance & audit'
  },
  {
    name: 'System Monitor',
    href: '/system-monitor',
    icon: Activity,
    description: 'Platform health'
  }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-72 border-r border-zinc-300 bg-gradient-to-b from-zinc-900 via-zinc-800 to-zinc-900 shadow-xl">
      <div className="flex h-full flex-col">
        {/* Logo/Header */}
        <div className="flex h-16 items-center border-b border-zinc-700 px-6 bg-black/20">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-blue-600 to-cyan-500 shadow-lg">
              <Activity className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white">EDPGEDS</h1>
              <p className="text-xs text-cyan-400">Enterprise Intelligence</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className={cn(
                      'group flex items-start gap-3 rounded-lg px-3 py-2.5 text-sm transition-all',
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30'
                        : 'text-zinc-300 hover:bg-white/10 hover:text-white'
                    )}
                  >
                    <item.icon className={cn(
                      'h-5 w-5 shrink-0 mt-0.5',
                      isActive ? 'text-white' : 'text-zinc-400 group-hover:text-cyan-400'
                    )} />
                    <div className="flex flex-col">
                      <span className="font-medium leading-tight">{item.name}</span>
                      <span className={cn(
                        'text-xs leading-tight mt-0.5',
                        isActive ? 'text-cyan-100' : 'text-zinc-400 group-hover:text-zinc-300'
                      )}>
                        {item.description}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="border-t border-zinc-700 p-4 bg-black/20">
          <div className="rounded-lg bg-white/10 p-3 backdrop-blur-sm border border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-full bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white text-xs font-bold shadow-lg">
                  SU
                </div>
                <div>
                  <p className="text-xs font-medium text-white">Super User</p>
                  <p className="text-xs text-cyan-400">Administrator</p>
                </div>
              </div>
              <Settings className="h-4 w-4 text-zinc-400 hover:text-cyan-400 cursor-pointer transition-colors" />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
