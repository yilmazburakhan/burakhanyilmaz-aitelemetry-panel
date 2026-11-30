import React, { useEffect, useState, useMemo } from 'react';
import { PanelProps } from '@grafana/data';
import { SimpleOptions } from '../types';
import { ClientAiEngine } from '../utils/aiEngine';
import { LiveWebSocketFeed } from '../utils/websocketService';

interface Props extends PanelProps<SimpleOptions> {}

export const SimplePanel: React.FC<Props> = ({ options, data, width, height }) => {
  const [liveData, setLiveData] = useState<{ values: number[]; times: number[] }>({ values: [], times: [] });

  useEffect(() => {
    if (!options.enableLiveWebSocket) {
      return;
    }

    const feed = new LiveWebSocketFeed();
    feed.connect((price, time) => {
      setLiveData((prev) => {
        const nextVals = [...prev.values.slice(-29), price];
        const nextTimes = [...prev.times.slice(-29), time];
        return { values: nextVals, times: nextTimes };
      });
    });

    return () => feed.disconnect();
  }, [options.enableLiveWebSocket]);

  const chartSeries = useMemo(() => {
    if (options.enableLiveWebSocket && liveData.values.length > 0) {
      return { values: liveData.values, times: liveData.times };
    }

    const firstSeries = data.series[0];
    if (!firstSeries) {
      return { values: [42, 45, 41, 58, 44, 78, 43, 46, 42, 40], times: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] };
    }

    const valField = firstSeries.fields.find((f) => f.type === 'number');
    const timeField = firstSeries.fields.find((f) => f.type === 'time');

    const values = valField ? (valField.values.toArray() as number[]) : [42, 45, 41, 58, 44, 78, 43, 46];
    const times = timeField ? (timeField.values.toArray() as number[]) : values.map((_, i) => i);

    return { values, times };
  }, [data, options.enableLiveWebSocket, liveData]);

  const { anomalies, prediction } = useMemo(() => {
    if (!options.enableAiAnomalyDetection) {
      return { anomalies: [], prediction: null };
    }
    const detected = ClientAiEngine.detectAnomalies(
      chartSeries.values,
      chartSeries.times,
      options.anomalyThreshold
    );
    const pred = ClientAiEngine.predictTrend(chartSeries.values, 5);
    return { anomalies: detected, prediction: pred };
  }, [chartSeries, options.enableAiAnomalyDetection, options.anomalyThreshold]);

  const maxVal = Math.max(...chartSeries.values, 1);
  const minVal = Math.min(...chartSeries.values, 0);
  const range = maxVal - minVal || 1;
  const svgHeight = Math.max(height - 120, 60);

  const points = chartSeries.values
    .map((val, idx) => {
      const x = (idx / (chartSeries.values.length - 1 || 1)) * (width - 40) + 20;
      const y = svgHeight - ((val - minVal) / range) * (svgHeight - 20) + 10;
      return `${x},${y}`;
    })
    .join(' ');

  const areaPoints = `${points} ${width - 20},${svgHeight + 10} 20,${svgHeight + 10}`;

  return (
    <div
      style={{
        width,
        height,
        padding: '12px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
        backgroundColor: '#111217',
        color: '#d8d9da',
        borderRadius: '6px',
      }}
    >
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, color: '#9ca3af' }}>
            {options.enableLiveWebSocket ? '🔴 LIVE WEBSOCKET (BTC/USDT)' : '📊 TELEMETRY STREAM'}
          </span>
          {options.enableAiAnomalyDetection && prediction && (
            <span
              style={{
                fontSize: '11px',
                padding: '2px 8px',
                borderRadius: '4px',
                backgroundColor: prediction.trend === 'UPWARD' ? '#065f46' : '#991b1b',
                color: '#fff',
              }}
            >
              AI Forecast: {prediction.trend} (Next ~{prediction.nextPredictedValue})
            </span>
          )}
        </div>

        {anomalies.length > 0 && (
          <div
            style={{
              marginTop: '6px',
              padding: '6px 10px',
              backgroundColor: 'rgba(239, 68, 68, 0.15)',
              borderLeft: '3px solid #ef4444',
              fontSize: '11px',
              color: '#fca5a5',
            }}
          >
            ⚠️ <strong>{anomalies.length} Anomaly Point(s):</strong> {anomalies[anomalies.length - 1].reason} (Value:{' '}
            {anomalies[anomalies.length - 1].value})
          </div>
        )}
      </div>

      <div style={{ flex: 1, margin: '8px 0', position: 'relative' }}>
        <svg width={width - 24} height={svgHeight}>
          {options.chartType === 'area' && (
            <polygon fill={options.chartColor} fillOpacity="0.2" points={areaPoints} />
          )}
          <polyline fill="none" stroke={options.chartColor} strokeWidth="2.5" points={points} />
          {anomalies.map((anom) => {
            const x = (anom.index / (chartSeries.values.length - 1 || 1)) * (width - 40) + 20;
            const y = svgHeight - ((anom.value - minVal) / range) * (svgHeight - 20) + 10;
            return (
              <g key={anom.index}>
                <circle cx={x} cy={y} r="5" fill="#ef4444" />
                <circle cx={x} cy={y} r="9" fill="none" stroke="#ef4444" strokeWidth="1.5" opacity="0.7" />
              </g>
            );
          })}
        </svg>
      </div>

      <div
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          paddingTop: '6px',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '11px',
        }}
      >
        <span>
          Developed by <strong>{options.developerName}</strong>
        </span>
        <span style={{ color: '#10b981' }}>● Status: Operational</span>
      </div>
    </div>
  );
};