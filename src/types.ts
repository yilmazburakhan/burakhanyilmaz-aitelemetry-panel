export type ChartType = 'line' | 'area';

export interface SimpleOptions {
  developerName: string;
  chartColor: string;
  chartType: ChartType;
  enableLiveWebSocket: boolean;
  enableAiAnomalyDetection: boolean;
  anomalyThreshold: number;
}