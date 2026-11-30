export class LiveWebSocketFeed {
  private ws: WebSocket | null = null;
  private onMessageCallback: ((price: number, time: number) => void) | null = null;

  connect(onData: (price: number, time: number) => void) {
    this.onMessageCallback = onData;
    this.ws = new WebSocket('wss://stream.binance.com:9443/ws/btcusdt@trade');

    this.ws.onmessage = (event) => {
      try {
        const message = JSON.parse(event.data);
        const price = parseFloat(message.p);
        const time = message.T;
        if (this.onMessageCallback) {
          this.onMessageCallback(price, time);
        }
      } catch (err) {
        console.error('WebSocket parsing error:', err);
      }
    };
  }

  disconnect() {
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}