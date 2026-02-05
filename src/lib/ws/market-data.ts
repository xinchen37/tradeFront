import mqtt, { MqttClient } from 'mqtt';
import pako from 'pako';
import { Subject } from 'rxjs';

import { mqttPassword, mqttUserName, topicPath } from '@/common/mqtt';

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

  public mqttClient: MqttClient;

  constructor() {
    this.mqttClient = mqtt.connect(MarketDataService.brokerUrl, {
      clean: true,
      keepalive: 30,
      clientId: 'soju' + Date.now(),
      username: mqttUserName,
      password: mqttPassword,
      reconnectPeriod: 3000,
    });
  }

  init() {
    this.mqttClient.on('message', (topic, payload) => {
      const result = JSON.parse(pako.inflate(payload, { to: 'string' }));

      console.log('result:', result);
      console.log('topic:', topic);

      if (result.code === 200 && result.data) {
        const data = result.data;
        const topicUrls = {
          data24HTicker: topic.includes(topicPath.data24HTicker) ? topic : '',
          orderDepth: topic.includes(topicPath.orderDepth) ? topic : '',
          kline: topic.includes(topicPath.kline) ? topic : '',
          tradeDeals: topic.includes(topicPath.tradeDeals) ? topic : '',
          allTickers: topic.includes(topicPath.allTickers) ? topic : '',
          markPrice: topic.includes(topicPath.markPrice) ? topic : '',
        };

        switch (topic) {
          case topicUrls.data24HTicker:
            this.messages$.next(data);
            break;
          case topicUrls.orderDepth:
            this.messages$.next(data);
            break;
          case topicUrls.kline:
            this.messages$.next(data);
            break;
          case topicUrls.tradeDeals:
            this.messages$.next(data);
            break;
        }
      }
      // console.log(payload.toString());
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
