// EDPGEDS Type Definitions

export interface MasterEntity {
  master_entity_id: string;
  entity_type: string;
  entity_code: string;
  entity_name: string;
  source_system?: string;
  source_reference_id?: string;
  status: string;
  effective_date: string;
  last_sync_at?: string;
  metadata?: Record<string, any>;
  created_at: string;
  updated_at: string;
}

export interface IntegrationEndpoint {
  integration_id: string;
  source_system_name: string;
  api_endpoint?: string;
  data_domain?: string;
  sync_frequency?: string;
  last_run_at?: string;
  last_status?: string;
  status: string;
  config?: Record<string, any>;
}

export interface DataSyncLog {
  sync_log_id: string;
  integration_id: string;
  run_datetime: string;
  records_processed: number;
  records_inserted: number;
  records_updated: number;
  records_failed: number;
  error_summary?: string;
  status: string;
}

export interface DimSite {
  site_key: string;
  site_code: string;
  site_name: string;
  site_type: string;
  latitude?: number;
  longitude?: number;
  region?: string;
  district?: string;
  status: string;
}

export interface GISLayer {
  layer_id: string;
  layer_name: string;
  layer_type: string;
  source_system?: string;
  refresh_frequency?: string;
  visibility_scope?: string;
  status: string;
}

export interface GISFeature {
  feature_id: string;
  layer_id: string;
  feature_type: string;
  geometry: any;
  properties: Record<string, any>;
  entity_reference_id?: string;
  status: string;
}

export interface KPIDefinition {
  kpi_id: string;
  kpi_code: string;
  kpi_name: string;
  kpi_category: string;
  formula_definition?: string;
  target_value?: number;
  warning_threshold?: number;
  critical_threshold?: number;
  unit_of_measure?: string;
  owner_role?: string;
  status: string;
}

export interface KPISnapshot {
  snapshot_id: string;
  kpi_id: string;
  snapshot_date: string;
  snapshot_period: string;
  actual_value?: number;
  target_value?: number;
  variance_to_target?: number;
  variance_percentage?: number;
  status: string;
  remarks?: string;
}

export interface CommandEvent {
  event_id: string;
  event_source: string;
  event_type: string;
  event_datetime: string;
  site_id?: string;
  severity: string;
  title: string;
  summary?: string;
  status: string;
  assigned_to?: string;
  resolved_at?: string;
  resolution_notes?: string;
}

export interface AlertRule {
  alert_rule_id: string;
  rule_code: string;
  rule_name: string;
  source_system?: string;
  metric_name?: string;
  condition_operator?: string;
  threshold_value?: number;
  severity: string;
  notification_target?: string;
  status: string;
}

export interface EnterpriseAlert {
  alert_id: string;
  alert_rule_id: string;
  triggered_at: string;
  source_reference?: string;
  site_id?: string;
  current_value?: number;
  threshold_value?: number;
  severity: string;
  status: string;
  acknowledged_by?: string;
  acknowledged_at?: string;
  resolved_at?: string;
  remarks?: string;
}

export interface ReportDefinition {
  report_id: string;
  report_code: string;
  report_name: string;
  report_category: string;
  data_source?: string;
  report_frequency?: string;
  owner_role?: string;
  status: string;
}

export interface GeneratedReport {
  generated_report_id: string;
  report_id: string;
  generated_at: string;
  period_start: string;
  period_end: string;
  file_path?: string;
  file_format?: string;
  generated_by?: string;
  status: string;
}

export interface ForecastModel {
  forecast_id: string;
  forecast_code: string;
  forecast_name: string;
  forecast_type: string;
  period_type: string;
  base_data_source?: string;
  owner_user_id?: string;
  status: string;
}

export interface DataQualityRule {
  dq_rule_id: string;
  rule_code: string;
  rule_name: string;
  data_domain: string;
  validation_logic: string;
  severity: string;
  status: string;
}

export interface DataQualityIssue {
  dq_issue_id: string;
  dq_rule_id: string;
  detected_at: string;
  source_system?: string;
  record_reference?: string;
  issue_summary?: string;
  status: string;
  assigned_to?: string;
  resolved_at?: string;
}

export interface ViewProfile {
  view_id: string;
  view_code: string;
  view_name: string;
  audience_type: string;
  description?: string;
  status: string;
}

// Dashboard specific types
export interface DashboardKPI {
  label: string;
  value: number | string;
  target?: number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  status?: 'success' | 'warning' | 'critical';
  change?: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  [key: string]: any;
}

export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';
export type EventStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED';
export type AlertStatus = 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED';
