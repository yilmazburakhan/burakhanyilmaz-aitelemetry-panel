export interface AnomalyPoint {
  index: number;
  value: number;
  timestamp: number;
  zScore: number;
  reason: string;
}

export interface PredictionResult {
  nextPredictedValue: number;
  trend: 'UPWARD' | 'DOWNWARD' | 'STABLE';
}

export class ClientAiEngine {
  static detectAnomalies(values: number[], timestamps: number[], threshold: number): AnomalyPoint[] {
    if (values.length < 4) {
      return [];
    }

    const mean = values.reduce((acc, curr) => acc + curr, 0) / values.length;
    const variance = values.reduce((acc, curr) => acc + Math.pow(curr - mean, 2), 0) / values.length;
    const stdDev = Math.sqrt(variance);

    if (stdDev === 0) {
      return [];
    }

    const anomalies: AnomalyPoint[] = [];

    values.forEach((val, idx) => {
      const zScore = (val - mean) / stdDev;
      if (Math.abs(zScore) >= threshold) {
        anomalies.push({
          index: idx,
          value: val,
          timestamp: timestamps[idx] || Date.now(),
          zScore: parseFloat(zScore.toFixed(2)),
          reason: zScore > 0 ? `Spike (Z: +${zScore.toFixed(2)})` : `Dip (Z: ${zScore.toFixed(2)})`,
        });
      }
    });

    return anomalies;
  }

  static predictTrend(values: number[], windowSize = 5): PredictionResult {
    if (values.length < 2) {
      return { nextPredictedValue: values[0] || 0, trend: 'STABLE' };
    }

    const slice = values.slice(-windowSize);
    const n = slice.length;
    let sumX = 0;
    let sumY = 0;
    let sumXY = 0;
    let sumXX = 0;

    for (let i = 0; i < n; i++) {
      sumX += i;
      sumY += slice[i];
      sumXY += i * slice[i];
      sumXX += i * i;
    }

    const denominator = n * sumXX - sumX * sumX;
    const slope = denominator === 0 ? 0 : (n * sumXY - sumX * sumY) / denominator;
    const intercept = (sumY - slope * sumX) / n;
    const nextVal = slope * n + intercept;

    return {
      nextPredictedValue: parseFloat(nextVal.toFixed(2)),
      trend: slope > 0.05 ? 'UPWARD' : slope < -0.05 ? 'DOWNWARD' : 'STABLE',
    };
  }
}