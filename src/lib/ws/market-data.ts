import mqtt, { MqttClient } from 'mqtt';
import { Subject } from 'rxjs';

interface ChatMessage {
  type: 'message' | 'join' | 'leave' | 'error';
  user: string;
  content: string;
  timestamp: Date;
}

// type RES = unknown

class MarketDataService {
  private static brokerUrl = `ws://172.30.26.174:58083/mqtt`;

  private destroy$ = new Subject<void>();

  public messages$ = new Subject<ChatMessage>();

  private mqttClient: MqttClient;

  constructor() {
    this.mqttClient = mqtt.connect(MarketDataService.brokerUrl, {
      clientId: 'soju' + Date.now(),
      username: 'pub-quote',
      password: 'pub-quote',
      reconnectPeriod: 3000,
    });
  }

  init() {
    this.mqttClient.on('message', (topic, payload) => {
      console.log('topic:', topic);
      console.log(payload.toString());
    });
  }

  // 关闭连接
  disconnect(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

const marketDataService = new MarketDataService();

export { marketDataService };
