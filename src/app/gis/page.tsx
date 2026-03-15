'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Map,
  MapPin,
  Layers,
  Filter,
  Eye,
  EyeOff
} from 'lucide-react';

export default function GISIntelligence() {
  const [activeLayers, setActiveLayers] = useState<string[]>(['sites', 'routes']);

  const mapLayers = [
    { id: 'sites', name: 'Sites & Hubs', count: 47, color: 'bg-blue-500' },
    { id: 'farms', name: 'Farm Blocks', count: 89, color: 'bg-green-500' },
    { id: 'aquaculture', name: 'Aquaculture Sites', count: 12, color: 'bg-cyan-500' },
    { id: 'warehouses', name: 'Warehouses', count: 18, color: 'bg-orange-500' },
    { id: 'routes', name: 'Logistics Routes', count: 34, color: 'bg-purple-500' },
    { id: 'monitoring', name: 'Monitoring Zones', count: 23, color: 'bg-red-500' }
  ];

  const sites = [
    {
      id: '1',
      name: 'Kikori Central Hub',
      type: 'Primary Hub',
      region: 'Kikori Basin',
      coordinates: '-7.424, 144.251',
      status: 'ACTIVE',
      operations: ['Agriculture', 'Processing', 'Logistics']
    },
    {
      id: '2',
      name: 'Delta Processing Plant',
      type: 'Processing Facility',
      region: 'Delta Region',
      coordinates: '-7.512, 144.189',
      status: 'ACTIVE',
      operations: ['Processing', 'Quality Assurance']
    },
    {
      id: '3',
      name: 'Coastal Aquaculture Site A',
      type: 'Aquaculture',
      region: 'Coastal Zone',
      coordinates: '-7.628, 144.456',
      status: 'ACTIVE',
      operations: ['Aquaculture']
    },
    {
      id: '4',
      name: 'Highland Plantation Block 7',
      type: 'Agriculture',
      region: 'Highland Zone',
      coordinates: '-7.328, 144.123',
      status: 'ACTIVE',
      operations: ['Agriculture', 'Harvest']
    },
    {
      id: '5',
      name: 'Port Warehouse Complex',
      type: 'Warehouse',
      region: 'Port Zone',
      coordinates: '-7.456, 144.678',
      status: 'ACTIVE',
      operations: ['Storage', 'Export']
    }
  ];

  const toggleLayer = (layerId: string) => {
    setActiveLayers(prev =>
      prev.includes(layerId)
        ? prev.filter(id => id !== layerId)
        : [...prev, layerId]
    );
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* Header */}
      <div className="border-b border-zinc-200 bg-white">
        <div className="px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-zinc-900">
                GIS Intelligence Platform
              </h1>
              <p className="text-sm text-zinc-500 mt-1">
                Geospatial visualization and regional operations mapping
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="outline">
                <MapPin className="h-3 w-3 mr-1.5" />
                47 Sites Mapped
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Map Controls */}
          <div className="space-y-6">
            {/* Layer Control */}
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Layers className="h-5 w-5 text-zinc-600" />
                <h3 className="text-lg font-semibold text-zinc-900">Map Layers</h3>
              </div>
              <div className="space-y-2">
                {mapLayers.map((layer) => (
                  <button
                    key={layer.id}
                    onClick={() => toggleLayer(layer.id)}
                    className="w-full flex items-center justify-between p-3 rounded-lg border border-zinc-200 hover:bg-zinc-50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {activeLayers.includes(layer.id) ? (
                        <Eye className="h-4 w-4 text-zinc-600" />
                      ) : (
                        <EyeOff className="h-4 w-4 text-zinc-400" />
                      )}
                      <div className={`h-3 w-3 rounded-full ${layer.color}`} />
                      <span className="text-sm font-medium text-zinc-900">{layer.name}</span>
                    </div>
                    <Badge variant="secondary" className="text-xs">{layer.count}</Badge>
                  </button>
                ))}
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-zinc-900 mb-4">Regional Coverage</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-zinc-600">Kikori Basin</span>
                    <span className="font-semibold">18 Sites</span>
                  </div>
                  <div className="h-2 rounded-full bg-zinc-200">
                    <div className="h-full w-[45%] bg-blue-500 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-zinc-600">Delta Region</span>
                    <span className="font-semibold">12 Sites</span>
                  </div>
                  <div className="h-2 rounded-full bg-zinc-200">
                    <div className="h-full w-[30%] bg-green-500 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-zinc-600">Coastal Zone</span>
                    <span className="font-semibold">10 Sites</span>
                  </div>
                  <div className="h-2 rounded-full bg-zinc-200">
                    <div className="h-full w-[25%] bg-cyan-500 rounded-full" />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-zinc-600">Highland Zone</span>
                    <span className="font-semibold">7 Sites</span>
                  </div>
                  <div className="h-2 rounded-full bg-zinc-200">
                    <div className="h-full w-[18%] bg-orange-500 rounded-full" />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Map and Site List */}
          <div className="lg:col-span-3 space-y-6">
            {/* Map Placeholder */}
            <Card className="p-6">
              <div className="bg-gradient-to-br from-zinc-100 to-zinc-200 rounded-lg p-12 text-center">
                <Map className="h-16 w-16 mx-auto text-zinc-400 mb-4" />
                <h3 className="text-lg font-semibold text-zinc-900 mb-2">
                  Interactive Map View
                </h3>
                <p className="text-sm text-zinc-500 max-w-md mx-auto mb-6">
                  Leaflet map integration showing all operational sites, logistics routes,
                  monitoring zones, and real-time asset locations across the Kikori Basin region.
                </p>
                <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
                  <div className="p-4 bg-white rounded-lg">
                    <p className="text-2xl font-bold text-blue-600">47</p>
                    <p className="text-xs text-zinc-500">Sites</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg">
                    <p className="text-2xl font-bold text-green-600">89</p>
                    <p className="text-xs text-zinc-500">Farm Blocks</p>
                  </div>
                  <div className="p-4 bg-white rounded-lg">
                    <p className="text-2xl font-bold text-purple-600">34</p>
                    <p className="text-xs text-zinc-500">Routes</p>
                  </div>
                </div>
              </div>
            </Card>

            {/* Site Directory */}
            <Card className="p-6">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-zinc-900">Site Directory</h3>
                <p className="text-sm text-zinc-500">All operational sites and facilities</p>
              </div>

              <Tabs defaultValue="all" className="w-full">
                <TabsList>
                  <TabsTrigger value="all">All Sites</TabsTrigger>
                  <TabsTrigger value="agriculture">Agriculture</TabsTrigger>
                  <TabsTrigger value="aquaculture">Aquaculture</TabsTrigger>
                  <TabsTrigger value="processing">Processing</TabsTrigger>
                  <TabsTrigger value="logistics">Logistics</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="mt-4">
                  <div className="space-y-3">
                    {sites.map((site) => (
                      <div
                        key={site.id}
                        className="flex items-start justify-between p-4 rounded-lg border border-zinc-200 bg-white hover:border-zinc-300 transition-colors"
                      >
                        <div className="flex items-start gap-3 flex-1">
                          <MapPin className="h-5 w-5 text-blue-500 mt-0.5" />
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-1">
                              <div>
                                <h4 className="font-semibold text-zinc-900">{site.name}</h4>
                                <p className="text-sm text-zinc-500">{site.type} • {site.region}</p>
                              </div>
                              <Badge variant={site.status === 'ACTIVE' ? 'default' : 'secondary'}>
                                {site.status}
                              </Badge>
                            </div>
                            <p className="text-xs text-zinc-500 mb-2">
                              Coordinates: {site.coordinates}
                            </p>
                            <div className="flex gap-2 flex-wrap">
                              {site.operations.map((op, idx) => (
                                <span
                                  key={idx}
                                  className="px-2 py-1 bg-zinc-100 text-xs font-medium text-zinc-700 rounded"
                                >
                                  {op}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                        <button className="ml-4 text-sm text-blue-600 hover:text-blue-700 font-medium">
                          View →
                        </button>
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="agriculture" className="mt-4">
                  <p className="text-sm text-zinc-500 text-center py-8">
                    Agriculture sites filtered view
                  </p>
                </TabsContent>

                <TabsContent value="aquaculture" className="mt-4">
                  <p className="text-sm text-zinc-500 text-center py-8">
                    Aquaculture sites filtered view
                  </p>
                </TabsContent>

                <TabsContent value="processing" className="mt-4">
                  <p className="text-sm text-zinc-500 text-center py-8">
                    Processing facilities filtered view
                  </p>
                </TabsContent>

                <TabsContent value="logistics" className="mt-4">
                  <p className="text-sm text-zinc-500 text-center py-8">
                    Logistics sites filtered view
                  </p>
                </TabsContent>
              </Tabs>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
