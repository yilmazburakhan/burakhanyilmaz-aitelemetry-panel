import { ClientAiEngine } from './aiEngine';

describe('ClientAiEngine Unit Tests', () => {
  test('should detect spike anomaly correctly using Z-score', () => {
    // Normal veri akisi ve belirgin bir tepe (spike) degeri
    const values = [10, 11, 10, 12, 11, 95, 10, 11];
    const timestamps = values.map((_, i) => Date.now() + i * 1000);

    const anomalies = ClientAiEngine.detectAnomalies(values, timestamps, 2.0);

    expect(anomalies.length).toBeGreaterThan(0);
    expect(anomalies[0].value).toBe(95);
    expect(anomalies[0].reason).toContain('Spike');
  });

  test('should accurately predict upward trend', () => {
    const upwardValues = [100, 110, 120, 130, 140];
    const prediction = ClientAiEngine.predictTrend(upwardValues);

    expect(prediction.trend).toBe('UPWARD');
    expect(prediction.nextPredictedValue).toBeGreaterThan(140);
  });

  test('should return empty anomalies when dataset is too small', () => {
    const fewValues = [10, 20];
    const timestamps = [1, 2];

    const anomalies = ClientAiEngine.detectAnomalies(fewValues, timestamps, 2.0);
    expect(anomalies).toEqual([]);
  });
});