# EDPGEDS - Enterprise Data Platform, GIS and Executive Dashboard System

> Central Intelligence Layer for the Kikori Basin Super ERP Ecosystem

## Overview

**EDPGEDS** is the centralized data intelligence, reporting, GIS, and executive decision-support platform for the Kikori Basin integrated development initiative. It serves as the **regional digital command center**, consolidating data from all operational systems to provide real-time visibility, analytics, and strategic insights.

## Key Features

### 🎯 Executive Dashboard
- High-level KPIs across all business domains
- Production, logistics, inventory, and export performance metrics
- Cross-system operational summary
- Real-time status indicators and trend analysis

### 🚨 Command Center
- Live operational event monitoring
- Critical alert management
- System health status tracking
- Multi-severity event classification
- Quick action controls

### 🗺️ GIS Intelligence Platform
- Interactive geospatial visualization
- Multi-layer map controls (sites, farms, routes, monitoring zones)
- Regional coverage analysis
- Site directory with detailed information
- Operational site mapping

### 📊 Master Data Management
- Centralized enterprise entity management
- Sites, products, suppliers, customers, assets
- Source system synchronization tracking
- Master record consolidation
- Data quality monitoring

### 🔌 Integration Hub
- 8+ system integration monitoring
- Real-time sync status tracking
- Data exchange logs
- Success rate analytics
- Integration health dashboard

### 🔔 Alert Management
- Multi-level severity classification (Critical, High, Medium, Low)
- Threshold-based monitoring
- Alert rule configuration
- Assignment and acknowledgment workflow
- Historical alert tracking

## Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **ShadCN UI** - Consistent component library
- **Recharts** - Data visualization
- **Leaflet** - GIS mapping (ready for integration)

### Backend & Data
- **Supabase** - PostgreSQL database and authentication
- **PostgreSQL** - Relational database with advanced analytics
- **Supabase Storage** - File and document storage
- **Row Level Security** - Fine-grained access control

### Key Dependencies
```json
{
  "next": "15.3.7",
  "react": "19.0.0",
  "typescript": "^5",
  "tailwindcss": "^3.4.1",
  "@supabase/supabase-js": "^2.99.1",
  "recharts": "^3.8.0",
  "leaflet": "^1.9.4",
  "react-leaflet": "^5.0.0",
  "date-fns": "^4.1.0",
  "lucide-react": "^0.577.0"
}
```

## Database Schema

The platform includes comprehensive schema for all 12 core modules:

### Module 1: Enterprise Master Data Management
- `master_entities` - Centralized entity records
- Entity types: Sites, Products, Suppliers, Customers, Assets

### Module 2: Integration Hub
- `integration_endpoints` - System connection registry
- `data_sync_logs` - Synchronization tracking

### Module 3: Data Warehouse
- **Dimension Tables**: date, site, product, organization
- **Fact Tables**: production, logistics, inventory, maintenance, sales

### Module 4: GIS and Geospatial Intelligence
- `gis_layers` - Map layer definitions
- `gis_features` - Spatial feature data

### Module 5: Executive Dashboard & KPIs
- `kpi_definitions` - KPI metadata and thresholds
- `kpi_snapshots` - Historical KPI values

### Module 6: Operational Command Center
- `command_events` - Live operational events

### Module 7: Alerts & Thresholds
- `alert_rules` - Alert configuration
- `enterprise_alerts` - Active and historical alerts

### Module 8: Reporting
- `report_definitions` - Report templates
- `generated_reports` - Report execution history

### Module 9: Forecasting & Planning
- `forecast_models` - Forecasting configuration
- `forecast_scenarios` - Scenario analysis data

### Module 10: Multi-Stakeholder Views
- `view_profiles` - Audience-specific dashboard configurations

### Module 11: Data Quality & Governance
- `data_quality_rules` - Validation logic
- `data_quality_issues` - Issue tracking
- `data_audit_log` - Comprehensive audit trail

### Module 12: API & Data Services
- `data_services` - API endpoint registry
- `api_usage_log` - API consumption tracking

## Project Structure

```
edpgeds/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Executive Dashboard
│   │   ├── command-center/page.tsx     # Command Center
│   │   ├── gis/page.tsx               # GIS Intelligence
│   │   ├── master-data/page.tsx       # Master Data Management
│   │   ├── integrations/page.tsx      # Integration Hub
│   │   ├── alerts/page.tsx            # Alert Management
│   │   ├── analytics/                 # Data Warehouse (TODO)
│   │   ├── reports/                   # Report Library (TODO)
│   │   ├── forecasting/               # Forecasting (TODO)
│   │   └── ...
│   ├── components/
│   │   ├── ui/                        # ShadCN components
│   │   ├── sidebar.tsx                # Main navigation
│   │   ├── kpi-card.tsx              # KPI visualization
│   │   └── alert-list.tsx            # Alert display
│   └── lib/
│       ├── types.ts                   # TypeScript definitions
│       ├── supabase.ts               # Database client
│       └── utils.ts                   # Utility functions
├── supabase/
│   └── schema.sql                     # Complete database schema
└── ...
```

## Getting Started

### Prerequisites
- Node.js 18+ or Bun
- Supabase account (for production)

### Installation

1. **Clone and navigate to project**
```bash
cd edpgeds
```

2. **Install dependencies**
```bash
bun install
# or
npm install
```

3. **Set up environment variables**
Create `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Run development server**
```bash
bun run dev
# or
npm run dev
```

5. **Open browser**
Navigate to `http://localhost:3000`

### Database Setup

1. Create a Supabase project
2. Run the schema from `supabase/schema.sql` in the SQL editor
3. Update environment variables with your project credentials

## Navigation

The platform includes 12 main sections accessible via sidebar:

1. **Executive Dashboard** - Strategic KPIs and overview
2. **Command Center** - Live operational monitoring
3. **GIS Intelligence** - Geospatial visualization
4. **Analytics** - Data warehouse and reporting (TODO)
5. **Master Data** - Enterprise entity management
6. **Integrations** - System integration monitoring
7. **Alerts** - Alert management and configuration
8. **Reports** - Report library and generation (TODO)
9. **Forecasting** - Planning and scenario analysis (TODO)
10. **Stakeholder Views** - Multi-audience dashboards (TODO)
11. **Data Quality** - Governance and audit (TODO)
12. **System Monitor** - Platform health (TODO)

## Integration Points

EDPGEDS is designed to integrate with the entire Super ERP ecosystem:

- Landowner, Legal and JV Management System (LLMS)
- Agriculture and Aquaculture Production Management (AAPMS)
- Logistics, Fleet and Transport Management (LFTMS)
- Warehouse, Cold Chain and Inventory Management (WCCMS)
- Engineering, Asset and Maintenance Management (EAMMS)
- Processing, Production and Quality Assurance (PPQAMS)
- Supply Chain, Procurement and National Content (SCPNCMS)
- Export, Sales and Market Linkage (ESMLMS)
- Drone, IoT and Remote Monitoring (DIRMMS)
- COTS Corporate ERP / Finance

## User Roles

The platform supports role-based access control:

- **System Administrator** - Full platform access
- **Chief Data Officer** - Data governance oversight
- **Integration Engineer** - Pipeline management
- **GIS Analyst** - Map and spatial data management
- **Executive User** - Strategic dashboard access
- **Operations Control Manager** - Command center operations
- **Data Analyst** - Reporting and analytics
- **Partner/Investor Viewer** - Limited stakeholder views
- **Government/Agency Viewer** - Sector-specific access

## Deployment

### Netlify Deployment

The platform is configured for Netlify deployment:

```bash
# Build command
bun run build

# Output directory
.next
```

Configuration is included in `netlify.toml`.

### Environment Setup

Required environment variables for production:
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`

## Development Roadmap

### Phase 1: Core Platform ✅
- [x] Database schema design
- [x] UI component library
- [x] Executive dashboard
- [x] Command center
- [x] GIS platform
- [x] Master data management
- [x] Integration hub
- [x] Alert management

### Phase 2: Analytics & Reporting (In Progress)
- [ ] Data warehouse analytics page
- [ ] Report library and generation
- [ ] Forecasting and planning module
- [ ] Stakeholder-specific views
- [ ] Data quality dashboard
- [ ] System health monitoring

### Phase 3: Advanced Features (Planned)
- [ ] Real-time Leaflet map integration
- [ ] AI-powered anomaly detection
- [ ] Predictive analytics engine
- [ ] Mobile executive dashboard
- [ ] Advanced BI tool integration
- [ ] Automated report generation

### Phase 4: Production Readiness (Planned)
- [ ] Supabase authentication integration
- [ ] Role-based access control implementation
- [ ] Sample data seeding
- [ ] Performance optimization
- [ ] Security hardening
- [ ] User documentation

## Design Philosophy

EDPGEDS follows enterprise-grade design principles:

- **Command Center Aesthetic** - Dark mode for operational monitoring, light mode for analytics
- **Information Density** - Maximized data visibility without clutter
- **Status-Driven Design** - Color-coded severity and health indicators
- **Responsive Layout** - Optimized for desktop, tablet, and mobile
- **Consistent Components** - Unified design language via ShadCN UI
- **Performance First** - Optimized rendering and data loading

## Support

For technical support or questions:
- Review the `.same/todos.md` file for development status
- Check the `supabase/schema.sql` for database structure
- Contact: Same.New platform support

## License

Proprietary - Kikori Basin Development Initiative

---

**EDPGEDS** - Powering data-driven decision making for the Kikori Basin Super ERP ecosystem.
