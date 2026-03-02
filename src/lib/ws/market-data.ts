import mqtt, { MqttClient } from 'mqtt';
import pako from 'pako';
import { BehaviorSubject, Subject, map, share } from 'rxjs';

import {
  type TopicType,
  mqttPassword,
  mqttUserName,
  topicBuilders,
  topicPath,
} from '@/common/mqtt';

import type {
  AllTickersData,
  DepthData,
  KlineData,
  MarkPriceData,
  Ticker24hData,
  TradeDealData,
} from './market-data-dto';

class MarketDataService {
  private static brokerUrl = `ws://172.30.26.174:58083/mqtt`;

  // private destroy$ = new Subject<void>();

  // 私有化 Subject
  private orderDepthSub$ = new BehaviorSubject<DepthData>({ asks: [], bids: [] });
  private klineSub$ = new Subject<KlineData>();
  private ticker24hSub$ = new Subject<Ticker24hData>();
  private tradeDealSub$ = new BehaviorSubject<TradeDealData[]>([]);
  private allTickersSub$ = new Subject<AllTickersData[]>();
  private markPriceSub$ = new Subject<MarkPriceData>();

  // 暴露 Observable 进行订阅 //
  /**
   * @description 订单簿深度数据
   */
  public orderDepth$ = this.orderDepthSub$.asObservable();
  /**
   * @description K线实时数据
   */
  public kline$ = this.klineSub$.asObservable();
  /**
   * @description 24小时行情数据
   */
  public ticker24h$ = this.ticker24hSub$.asObservable();
  /**
   * @description 最新成交数据
   */
  public tradeDeal$ = this.tradeDealSub$.asObservable();

  /**
   * @description 行情摘要汇总数据
   */
  public allTickers$ = this.allTickersSub$.asObservable().pipe(
    map((data) => new Map(data.map((item) => [item.symbol, item]))),
    share(),
  );
  public markPrice$ = this.markPriceSub$.asObservable();
  /**
   * @description 最新成交数据中第一条
   */
  public latestTradeDeal$ = this.tradeDealSub$.asObservable().pipe(map((data) => data[0]));

  private mqttClient: MqttClient;
  private latestTopics: Partial<Record<TopicType, string>> = {};
  private lastAllTickersTime: number = 0;
  private lastOrderDepthTime: number = 0;
  private lastTradeDealsTime: number = 0;
  private lastTicker24hTime: number = 0;

  constructor() {
    this.mqttClient = mqtt.connect(MarketDataService.brokerUrl, {
      clean: true,
      keepalive: 30,
      clientId: 'soju' + Date.now(),
      username: mqttUserName,
      password: mqttPassword,
      reconnectPeriod: 3000,
    });
    this.init();
  }

  private init() {
    this.mqttClient.on('message', (topic, payload) => {
      const now = Date.now();

      // Throttle heavy parsing for allTickers topic to avoid blocking main thread
      if (topic.includes(topicPath.allTickers)) {
        if (now - this.lastAllTickersTime < 1000) return;
        this.lastAllTickersTime = now;
      }

      // Throttle orderDepth (high frequency)
      if (topic.includes(topicPath.orderDepth)) {
        if (now - this.lastOrderDepthTime < 100) return;
        this.lastOrderDepthTime = now;
      }

      // Throttle tradeDeals
      if (topic.includes(topicPath.tradeDeals)) {
        if (now - this.lastTradeDealsTime < 500) return;
        this.lastTradeDealsTime = now;
      }

      // Throttle ticker24h
      if (topic.includes(topicPath.data24HTicker)) {
        if (now - this.lastTicker24hTime < 1000) return;
        this.lastTicker24hTime = now;
      }

      const result = JSON.parse(pako.inflate(payload, { to: 'string' }));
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
            this.ticker24hSub$.next(data);
            break;
          case topicUrls.orderDepth:
            this.orderDepthSub$.next(data);
            break;
          case topicUrls.kline:
            this.klineSub$.next(data);
            break;
          case topicUrls.tradeDeals:
            this.tradeDealSub$.next(data);
            break;
          case topicUrls.markPrice:
            this.markPriceSub$.next(data);
            break;
          case topicUrls.allTickers:
            this.allTickersSub$.next(data);
            break;
        }
      }
    });
  }

  public subscribe({
    symbol,
    period,
    topics,
    tick,
  }: {
    symbol: string;
    period?: string;
    tick?: string;
    topics: TopicType[];
  }) {
    // 取消之前的订阅
    this.unsubscribe(topics);

    topics.forEach((type) => {
      const builder = topicBuilders[type];
      if (!builder) {
        throw new Error(`未知 topic 类型: ${type}`);
      }
      this.latestTopics[type] = builder({ symbol, period, tick });
    });

    this.mqttClient.subscribe(Object.values(this.latestTopics), (message) => {
      console.log('connect mqtt message:', message);
    });
  }

  public unsubscribe(topics: TopicType[]) {
    // 查询上一次订阅 topic内容
    const unsubscribeTopics = topics.map((topic) => this.latestTopics[topic]).filter((i) => !!i);
    if (unsubscribeTopics.length) {
      this.mqttClient.unsubscribe(unsubscribeTopics as string[]);
    }
  }

  public disconnect(): void {
    this.unsubscribe(Object.keys(this.latestTopics) as TopicType[]);
  }
}

const marketDataService = new MarketDataService();

export { marketDataService };
