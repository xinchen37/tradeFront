import { BehaviorSubject, Subject, Subscription, timer } from 'rxjs';
import { retry, tap } from 'rxjs/operators';
import { WebSocketSubject, type WebSocketSubjectConfig, webSocket } from 'rxjs/webSocket';

import { socketEvent } from '@/common/mqtt';

import type {
  WsAccountAssets,
  WsUserContractNotify,
  WsUserMessage,
} from './web-socket-manager.dto';

type WsMessage = WsUserMessage | WsUserContractNotify | WsAccountAssets;

type Msg = {
  event: string;
  data: WsMessage;
  success: boolean;
};
const url = `ws://172.30.26.174:58504/ws`;

export class WebSocketManager {
  private static instance: WebSocketManager;
  private socket$: WebSocketSubject<Msg> | null = null;
  private subscription: Subscription | null = null;
  private accountSubject$ = new Subject<WsAccountAssets>();
  private messageSubject$ = new Subject<WsUserMessage>();
  private notifySubject$ = new Subject<WsUserContractNotify>();
  private connectionSubject$ = new BehaviorSubject<boolean>(false);
  private heartbeatInterval: ReturnType<typeof setInterval> | null = null;

  private readonly url = url;
  private readonly RECONNECT_INTERVAL = 3000;
  private readonly HEARTBEAT_PERIOD = 40000;

  public accountAssets$ = this.accountSubject$.asObservable();
  public userMessage$ = this.messageSubject$.asObservable();
  public userContractNotify$ = this.notifySubject$.asObservable();
  public connectionStatus$ = this.connectionSubject$.asObservable();

  private constructor() {
    this.connect();
  }

  public static getInstance(): WebSocketManager {
    if (!WebSocketManager.instance) {
      WebSocketManager.instance = new WebSocketManager();
    }
    return WebSocketManager.instance;
  }

  /**
   * 建立WebSocket连接并设置自动重连接。
   */
  public connect(): void {
    if (this.subscription && !this.subscription.closed) {
      console.warn('WebSocket is already connected');
      return;
    }

    const config: WebSocketSubjectConfig<Msg> = {
      url: this.url,
      serializer: (value) => {
        if (typeof value === 'string') {
          return value;
        }
        return JSON.stringify(value);
      },
      deserializer: (e) => {
        if (e.data === 'pong') {
          return { event: 'pong', data: {}, success: true };
        }
        try {
          return JSON.parse(e.data);
        } catch {
          return { event: 'error', data: e.data, success: false };
        }
      },
      openObserver: {
        next: () => {
          console.log('WebSocket connection established');
          this.startHeartbeat();
          this.connectionSubject$.next(true);
        },
      },
      closeObserver: {
        next: () => {
          console.log('WebSocket connection closed');
          this.stopHeartbeat();
          this.connectionSubject$.next(false);
        },
      },
    };

    this.socket$ = webSocket(config);

    // 订阅套接字以使其保持活动状态并处理传入的消息
    // 重试操作符在发生错误（例如，连接丢失）时自动处理重新连接
    this.subscription = this.socket$
      .pipe(
        tap({
          error: (err) => console.error('WebSocket error occurred:', err),
        }),
        retry({
          delay: () => {
            console.log(`Attempting to reconnect in ${this.RECONNECT_INTERVAL}ms...`);
            return timer(this.RECONNECT_INTERVAL);
          },
        }),
      )
      .subscribe({
        next: (msg: Msg) => {
          // console.log(msg);
          const { event } = msg;
          switch (event) {
            case socketEvent.contractAccount:
              this.accountSubject$.next(msg.data as WsAccountAssets);
              break;
            case socketEvent.contractNotify:
              this.notifySubject$.next(msg.data as WsUserContractNotify);
              break;
            case socketEvent.userMessage:
              this.messageSubject$.next(msg.data as WsUserMessage);
              break;
          }
        },
        error: (err) => {
          console.error('WebSocket subscription error:', err);
          this.stopHeartbeat();
          this.connectionSubject$.next(false);
        },
        complete: () => {
          console.log('WebSocket subscription completed');
          this.stopHeartbeat();
          this.connectionSubject$.next(false);
        },
      });
  }

  /**
   * 断开WebSocket连接
   */
  public disconnect(): void {
    this.stopHeartbeat();
    if (this.subscription) {
      this.subscription.unsubscribe();
      this.subscription = null;
    }
    if (this.socket$) {
      this.socket$.complete();
      this.socket$ = null;
    }
    console.log('WebSocket disconnected manually');
  }

  /**
   * 开始心跳
   */
  private startHeartbeat(): void {
    this.stopHeartbeat();
    // console.log('Starting heartbeat...');
    this.heartbeatInterval = setInterval(() => {
      this.sendMessage('ping');
    }, this.HEARTBEAT_PERIOD);
  }

  /**
   * 停止心跳
   */
  private stopHeartbeat(): void {
    if (this.heartbeatInterval) {
      // console.log('Stopping heartbeat...');
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }
  }

  /**
   * 通过WebSocket发送消息。
   * @param message The message to send.
   */
  public sendMessage(message: unknown): void {
    if (this.socket$) {
      // 注意：如果套接字断开连接，调用next（）可能会抛出或触发重新连接，具体取决于状态。
      // 使用WebSocketSubject，它通常缓冲或尝试发送。
      // 为了健壮性，您可能希望检查连接状态，但是RxJS可以处理很多这样的工作。
      this.socket$.next(message as Msg);
    } else {
      console.warn('Cannot send message: Socket not initialized');
    }
  }

  /**
   * 返回接收消息的可观察对象。
   * 消费者可以订阅它来接收更新。
   */
  public getMessages() {
    return this.messageSubject$.asObservable();
  }
}

const wsManager = WebSocketManager.getInstance();

// Subscribe to incoming messages
// wsManager.getMessages().subscribe((msg) => {
//   console.log('Received message:', msg);
// });

export { wsManager };

// wsManager.sendMessage({ type: 'ping', content: 'Hello World' });
