import { PanelPlugin } from '@grafana/data';
import { SimpleOptions } from './types';
import { SimplePanel } from './components/SimplePanel';

export const plugin = new PanelPlugin<SimpleOptions>(SimplePanel).setPanelOptions((builder) => {
  return builder
    .addTextInput({
      path: 'developerName',
      name: 'Developer Info',
      description: 'Zorunlu ogrenci kunye alani',
      defaultValue: 'Burakhan Yılmaz - SEN0415 Final Project',
    })
    .addColorPicker({
      path: 'chartColor',
      name: 'Chart Line Color',
      defaultValue: '#3b82f6',
    })
    .addSelect({
      path: 'chartType',
      name: 'Visualization Style',
      settings: {
        options: [
          { value: 'line', label: 'Smooth Line' },
          { value: 'area', label: 'Filled Area' },
        ],
      },
      defaultValue: 'line',
    })
    .addBooleanSwitch({
      path: 'enableLiveWebSocket',
      name: 'Real-Time WebSocket Feed',
      description: 'Canli BTC/USDT soket verisini dinler (+5 Bonus)',
      defaultValue: false,
    })
    .addBooleanSwitch({
      path: 'enableAiAnomalyDetection',
      name: 'Client-Side AI Engine',
      description: 'Istemci tarafinda Z-Score anomali tespiti ve trend kestirimi yapar (+10 Bonus & VBB)',
      defaultValue: true,
    })
    .addSliderInput({
      path: 'anomalyThreshold',
      name: 'AI Anomaly Sensitivity (Z-Score)',
      settings: {
        min: 1.5,
        max: 3.5,
        step: 0.1,
      },
      defaultValue: 2.2,
    });
});