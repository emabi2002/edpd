-- EDPGEDS Database Schema
-- Enterprise Data Platform, GIS and Executive Dashboard System

-- ============================================================================
-- MODULE 1: ENTERPRISE MASTER DATA MANAGEMENT
-- ============================================================================

CREATE TABLE master_entities (
    master_entity_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type VARCHAR(50) NOT NULL,
    entity_code VARCHAR(100) UNIQUE NOT NULL,
    entity_name VARCHAR(255) NOT NULL,
    source_system VARCHAR(100),
    source_reference_id VARCHAR(255),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    effective_date TIMESTAMP DEFAULT NOW(),
    last_sync_at TIMESTAMP,
    metadata JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_master_entities_type ON master_entities(entity_type);
CREATE INDEX idx_master_entities_status ON master_entities(status);

-- ============================================================================
-- MODULE 2: INTEGRATION HUB AND DATA EXCHANGE
-- ============================================================================

CREATE TABLE integration_endpoints (
    integration_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_system_name VARCHAR(100) NOT NULL,
    api_endpoint TEXT,
    data_domain VARCHAR(100),
    sync_frequency VARCHAR(50),
    last_run_at TIMESTAMP,
    last_status VARCHAR(20),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    config JSONB,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE data_sync_logs (
    sync_log_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    integration_id UUID REFERENCES integration_endpoints(integration_id),
    run_datetime TIMESTAMP DEFAULT NOW(),
    records_processed INTEGER DEFAULT 0,
    records_inserted INTEGER DEFAULT 0,
    records_updated INTEGER DEFAULT 0,
    records_failed INTEGER DEFAULT 0,
    error_summary TEXT,
    status VARCHAR(20),
    created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- MODULE 3: DATA WAREHOUSE AND ANALYTICAL MODEL
-- ============================================================================

-- Dimension Tables
CREATE TABLE dim_date (
    date_key INTEGER PRIMARY KEY,
    full_date DATE NOT NULL,
    year INTEGER,
    quarter INTEGER,
    month INTEGER,
    week INTEGER,
    day_of_week INTEGER,
    day_name VARCHAR(20),
    month_name VARCHAR(20),
    is_weekend BOOLEAN,
    is_holiday BOOLEAN,
    fiscal_year INTEGER,
    fiscal_quarter INTEGER
);

CREATE TABLE dim_site (
    site_key UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    site_code VARCHAR(100) UNIQUE NOT NULL,
    site_name VARCHAR(255),
    site_type VARCHAR(50),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    region VARCHAR(100),
    district VARCHAR(100),
    status VARCHAR(20),
    effective_from DATE,
    effective_to DATE,
    is_current BOOLEAN DEFAULT TRUE
);

CREATE TABLE dim_product (
    product_key UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    product_code VARCHAR(100) UNIQUE NOT NULL,
    product_name VARCHAR(255),
    product_category VARCHAR(100),
    product_subcategory VARCHAR(100),
    unit_of_measure VARCHAR(50),
    status VARCHAR(20),
    effective_from DATE,
    effective_to DATE,
    is_current BOOLEAN DEFAULT TRUE
);

CREATE TABLE dim_organization (
    org_key UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    org_code VARCHAR(100) UNIQUE NOT NULL,
    org_name VARCHAR(255),
    org_type VARCHAR(50),
    parent_org_key UUID REFERENCES dim_organization(org_key),
    level INTEGER,
    status VARCHAR(20),
    effective_from DATE,
    effective_to DATE,
    is_current BOOLEAN DEFAULT TRUE
);

-- Fact Tables
CREATE TABLE fact_production (
    fact_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date_key INTEGER REFERENCES dim_date(date_key),
    site_key UUID REFERENCES dim_site(site_key),
    product_key UUID REFERENCES dim_product(product_key),
    org_key UUID REFERENCES dim_organization(org_key),
    quantity_produced DECIMAL(15, 3),
    quantity_harvested DECIMAL(15, 3),
    yield_percentage DECIMAL(5, 2),
    quality_grade VARCHAR(20),
    shift VARCHAR(20),
    source_system VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE fact_logistics (
    fact_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date_key INTEGER REFERENCES dim_date(date_key),
    origin_site_key UUID REFERENCES dim_site(site_key),
    destination_site_key UUID REFERENCES dim_site(site_key),
    product_key UUID REFERENCES dim_product(product_key),
    quantity_shipped DECIMAL(15, 3),
    vehicle_code VARCHAR(100),
    distance_km DECIMAL(10, 2),
    duration_hours DECIMAL(6, 2),
    on_time BOOLEAN,
    temperature_compliant BOOLEAN,
    source_system VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE fact_inventory (
    fact_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date_key INTEGER REFERENCES dim_date(date_key),
    site_key UUID REFERENCES dim_site(site_key),
    product_key UUID REFERENCES dim_product(product_key),
    opening_stock DECIMAL(15, 3),
    receipts DECIMAL(15, 3),
    issues DECIMAL(15, 3),
    closing_stock DECIMAL(15, 3),
    stock_value DECIMAL(15, 2),
    days_on_hand INTEGER,
    source_system VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE fact_maintenance (
    fact_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date_key INTEGER REFERENCES dim_date(date_key),
    asset_code VARCHAR(100),
    site_key UUID REFERENCES dim_site(site_key),
    maintenance_type VARCHAR(50),
    downtime_hours DECIMAL(6, 2),
    cost DECIMAL(15, 2),
    completed BOOLEAN,
    source_system VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE fact_sales (
    fact_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    date_key INTEGER REFERENCES dim_date(date_key),
    product_key UUID REFERENCES dim_product(product_key),
    customer_code VARCHAR(100),
    quantity_sold DECIMAL(15, 3),
    revenue DECIMAL(15, 2),
    export_market VARCHAR(100),
    destination_country VARCHAR(100),
    source_system VARCHAR(100),
    created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- MODULE 4: GIS AND GEOSPATIAL INTELLIGENCE
-- ============================================================================

CREATE TABLE gis_layers (
    layer_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    layer_name VARCHAR(100) UNIQUE NOT NULL,
    layer_type VARCHAR(50),
    source_system VARCHAR(100),
    refresh_frequency VARCHAR(50),
    visibility_scope VARCHAR(100),
    layer_config JSONB,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE gis_features (
    feature_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    layer_id UUID REFERENCES gis_layers(layer_id),
    feature_type VARCHAR(50),
    geometry JSONB,
    properties JSONB,
    entity_reference_id UUID,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_gis_features_layer ON gis_features(layer_id);

-- ============================================================================
-- MODULE 5: EXECUTIVE DASHBOARD AND KPI SCORECARDS
-- ============================================================================

CREATE TABLE kpi_definitions (
    kpi_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kpi_code VARCHAR(100) UNIQUE NOT NULL,
    kpi_name VARCHAR(255) NOT NULL,
    kpi_category VARCHAR(100),
    formula_definition TEXT,
    target_value DECIMAL(15, 3),
    warning_threshold DECIMAL(15, 3),
    critical_threshold DECIMAL(15, 3),
    unit_of_measure VARCHAR(50),
    owner_role VARCHAR(100),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE kpi_snapshots (
    snapshot_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kpi_id UUID REFERENCES kpi_definitions(kpi_id),
    snapshot_date DATE NOT NULL,
    snapshot_period VARCHAR(20),
    actual_value DECIMAL(15, 3),
    target_value DECIMAL(15, 3),
    variance_to_target DECIMAL(15, 3),
    variance_percentage DECIMAL(5, 2),
    status VARCHAR(20),
    remarks TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_kpi_snapshots_date ON kpi_snapshots(snapshot_date);
CREATE INDEX idx_kpi_snapshots_kpi ON kpi_snapshots(kpi_id);

-- ============================================================================
-- MODULE 6: OPERATIONAL COMMAND CENTER
-- ============================================================================

CREATE TABLE command_events (
    event_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_source VARCHAR(100),
    event_type VARCHAR(50),
    event_datetime TIMESTAMP DEFAULT NOW(),
    site_id UUID REFERENCES dim_site(site_key),
    severity VARCHAR(20),
    title VARCHAR(255),
    summary TEXT,
    status VARCHAR(20) DEFAULT 'OPEN',
    assigned_to VARCHAR(100),
    resolved_at TIMESTAMP,
    resolution_notes TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_command_events_status ON command_events(status);
CREATE INDEX idx_command_events_severity ON command_events(severity);
CREATE INDEX idx_command_events_datetime ON command_events(event_datetime);

-- ============================================================================
-- MODULE 7: ALERTS, THRESHOLDS AND EXCEPTION MANAGEMENT
-- ============================================================================

CREATE TABLE alert_rules (
    alert_rule_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rule_code VARCHAR(100) UNIQUE NOT NULL,
    rule_name VARCHAR(255) NOT NULL,
    source_system VARCHAR(100),
    metric_name VARCHAR(100),
    condition_operator VARCHAR(20),
    threshold_value DECIMAL(15, 3),
    severity VARCHAR(20),
    notification_target VARCHAR(255),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE enterprise_alerts (
    alert_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    alert_rule_id UUID REFERENCES alert_rules(alert_rule_id),
    triggered_at TIMESTAMP DEFAULT NOW(),
    source_reference VARCHAR(255),
    site_id UUID REFERENCES dim_site(site_key),
    current_value DECIMAL(15, 3),
    threshold_value DECIMAL(15, 3),
    severity VARCHAR(20),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    acknowledged_by VARCHAR(100),
    acknowledged_at TIMESTAMP,
    resolved_at TIMESTAMP,
    remarks TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_alerts_status ON enterprise_alerts(status);
CREATE INDEX idx_alerts_severity ON enterprise_alerts(severity);

-- ============================================================================
-- MODULE 8: REPORTING AND DOCUMENT PUBLISHING
-- ============================================================================

CREATE TABLE report_definitions (
    report_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    report_code VARCHAR(100) UNIQUE NOT NULL,
    report_name VARCHAR(255) NOT NULL,
    report_category VARCHAR(100),
    data_source VARCHAR(100),
    report_frequency VARCHAR(50),
    template_path VARCHAR(255),
    owner_role VARCHAR(100),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE generated_reports (
    generated_report_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    report_id UUID REFERENCES report_definitions(report_id),
    generated_at TIMESTAMP DEFAULT NOW(),
    period_start DATE,
    period_end DATE,
    file_path VARCHAR(255),
    file_format VARCHAR(20),
    file_size_kb INTEGER,
    generated_by VARCHAR(100),
    status VARCHAR(20),
    created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- MODULE 9: PLANNING, FORECASTING AND SCENARIO ANALYSIS
-- ============================================================================

CREATE TABLE forecast_models (
    forecast_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    forecast_code VARCHAR(100) UNIQUE NOT NULL,
    forecast_name VARCHAR(255) NOT NULL,
    forecast_type VARCHAR(50),
    period_type VARCHAR(20),
    base_data_source VARCHAR(100),
    model_config JSONB,
    owner_user_id VARCHAR(100),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE forecast_scenarios (
    scenario_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    forecast_id UUID REFERENCES forecast_models(forecast_id),
    scenario_code VARCHAR(100) NOT NULL,
    scenario_name VARCHAR(255),
    assumption_notes TEXT,
    scenario_data JSONB,
    status VARCHAR(20) DEFAULT 'DRAFT',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE forecast_values (
    forecast_value_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    scenario_id UUID REFERENCES forecast_scenarios(scenario_id),
    period_date DATE,
    metric_name VARCHAR(100),
    forecast_value DECIMAL(15, 3),
    lower_bound DECIMAL(15, 3),
    upper_bound DECIMAL(15, 3),
    confidence_level DECIMAL(5, 2),
    created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- MODULE 10: MULTI-STAKEHOLDER VIEW MANAGEMENT
-- ============================================================================

CREATE TABLE view_profiles (
    view_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    view_code VARCHAR(100) UNIQUE NOT NULL,
    view_name VARCHAR(255) NOT NULL,
    audience_type VARCHAR(100),
    description TEXT,
    dashboard_config JSONB,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- MODULE 11: DATA QUALITY, AUDIT AND GOVERNANCE
-- ============================================================================

CREATE TABLE data_quality_rules (
    dq_rule_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rule_code VARCHAR(100) UNIQUE NOT NULL,
    rule_name VARCHAR(255) NOT NULL,
    data_domain VARCHAR(100),
    validation_logic TEXT,
    severity VARCHAR(20),
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE data_quality_issues (
    dq_issue_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dq_rule_id UUID REFERENCES data_quality_rules(dq_rule_id),
    detected_at TIMESTAMP DEFAULT NOW(),
    source_system VARCHAR(100),
    record_reference VARCHAR(255),
    issue_summary TEXT,
    status VARCHAR(20) DEFAULT 'OPEN',
    assigned_to VARCHAR(100),
    resolved_at TIMESTAMP,
    resolution_notes TEXT,
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE data_audit_log (
    audit_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id VARCHAR(100),
    action_type VARCHAR(50),
    entity_type VARCHAR(100),
    entity_reference UUID,
    action_datetime TIMESTAMP DEFAULT NOW(),
    old_value JSONB,
    new_value JSONB,
    ip_address VARCHAR(50),
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX idx_audit_log_user ON data_audit_log(user_id);
CREATE INDEX idx_audit_log_datetime ON data_audit_log(action_datetime);

-- ============================================================================
-- MODULE 12: API AND DATA SERVICES
-- ============================================================================

CREATE TABLE data_services (
    service_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_code VARCHAR(100) UNIQUE NOT NULL,
    service_name VARCHAR(255) NOT NULL,
    service_type VARCHAR(50),
    endpoint_path VARCHAR(255),
    data_domain VARCHAR(100),
    access_scope VARCHAR(100),
    api_config JSONB,
    status VARCHAR(20) DEFAULT 'ACTIVE',
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE api_usage_log (
    log_id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id UUID REFERENCES data_services(service_id),
    request_datetime TIMESTAMP DEFAULT NOW(),
    user_id VARCHAR(100),
    endpoint VARCHAR(255),
    method VARCHAR(10),
    status_code INTEGER,
    response_time_ms INTEGER,
    created_at TIMESTAMP DEFAULT NOW()
);

-- ============================================================================
-- VIEWS AND MATERIALIZED VIEWS FOR PERFORMANCE
-- ============================================================================

-- Executive Summary View
CREATE MATERIALIZED VIEW mv_executive_summary AS
SELECT
    current_date as snapshot_date,
    'Production' as kpi_category,
    COUNT(DISTINCT fp.site_key) as active_sites,
    SUM(fp.quantity_produced) as total_production,
    AVG(fp.yield_percentage) as avg_yield
FROM fact_production fp
WHERE fp.date_key >= (SELECT date_key FROM dim_date WHERE full_date = current_date - interval '30 days')
GROUP BY kpi_category
UNION ALL
SELECT
    current_date,
    'Logistics',
    COUNT(DISTINCT fl.origin_site_key),
    SUM(fl.quantity_shipped),
    AVG(CASE WHEN fl.on_time THEN 100 ELSE 0 END)
FROM fact_logistics fl
WHERE fl.date_key >= (SELECT date_key FROM dim_date WHERE full_date = current_date - interval '30 days')
GROUP BY kpi_category;

-- Command Center Active Events View
CREATE VIEW v_active_command_events AS
SELECT
    ce.event_id,
    ce.event_source,
    ce.event_type,
    ce.event_datetime,
    ds.site_name,
    ce.severity,
    ce.title,
    ce.status,
    ce.assigned_to,
    EXTRACT(EPOCH FROM (NOW() - ce.event_datetime))/3600 as hours_open
FROM command_events ce
LEFT JOIN dim_site ds ON ce.site_id = ds.site_key
WHERE ce.status IN ('OPEN', 'IN_PROGRESS')
ORDER BY ce.severity DESC, ce.event_datetime DESC;

-- Active Alerts View
CREATE VIEW v_active_alerts AS
SELECT
    ea.alert_id,
    ar.rule_name,
    ea.triggered_at,
    ds.site_name,
    ea.current_value,
    ea.threshold_value,
    ea.severity,
    ea.status,
    EXTRACT(EPOCH FROM (NOW() - ea.triggered_at))/3600 as hours_active
FROM enterprise_alerts ea
JOIN alert_rules ar ON ea.alert_rule_id = ar.alert_rule_id
LEFT JOIN dim_site ds ON ea.site_id = ds.site_key
WHERE ea.status = 'ACTIVE'
ORDER BY ea.severity DESC, ea.triggered_at DESC;

-- ============================================================================
-- SEED DATA FOR DATE DIMENSION
-- ============================================================================

-- Generate 5 years of dates
INSERT INTO dim_date (date_key, full_date, year, quarter, month, week, day_of_week, day_name, month_name, is_weekend, is_holiday, fiscal_year, fiscal_quarter)
SELECT
    TO_CHAR(d, 'YYYYMMDD')::INTEGER as date_key,
    d as full_date,
    EXTRACT(YEAR FROM d) as year,
    EXTRACT(QUARTER FROM d) as quarter,
    EXTRACT(MONTH FROM d) as month,
    EXTRACT(WEEK FROM d) as week,
    EXTRACT(DOW FROM d) as day_of_week,
    TO_CHAR(d, 'Day') as day_name,
    TO_CHAR(d, 'Month') as month_name,
    CASE WHEN EXTRACT(DOW FROM d) IN (0, 6) THEN TRUE ELSE FALSE END as is_weekend,
    FALSE as is_holiday,
    EXTRACT(YEAR FROM d) as fiscal_year,
    EXTRACT(QUARTER FROM d) as fiscal_quarter
FROM generate_series('2023-01-01'::DATE, '2027-12-31'::DATE, '1 day'::interval) d;

-- ============================================================================
-- ROW LEVEL SECURITY SETUP (TO BE ENABLED)
-- ============================================================================

-- Enable RLS on sensitive tables
-- ALTER TABLE master_entities ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE kpi_snapshots ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE enterprise_alerts ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE command_events ENABLE ROW LEVEL SECURITY;

-- Policies will be added based on specific role requirements
