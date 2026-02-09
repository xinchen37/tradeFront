import { Subject, timer } from 'rxjs';
import { retry, tap } from 'rxjs/operators';
import { WebSocketSubject, type WebSocketSubjectConfig, webSocket } from 'rxjs/webSocket';

// const api = 'api/market/ws';

// websocket
// const ws = "wss";

const url = `ws://172.30.26.174:58504/api/push/ws`;

export class WebSocketManager {
  private static instance: WebSocketManager;
  private socket$: WebSocketSubject<unknown> | null = null;
  private messageSubject$ = new Subject<unknown>();

  private readonly url = url;
  private readonly RECONNECT_INTERVAL = 3000;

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
  private connect(): void {
    const config: WebSocketSubjectConfig<unknown> = {
      url: this.url,
      openObserver: {
        next: () => console.log('WebSocket connection established'),
      },
      closeObserver: {
        next: () => console.log('WebSocket connection closed'),
      },
    };

    this.socket$ = webSocket(config);

    // 订阅套接字以使其保持活动状态并处理传入的消息
    // 重试操作符在发生错误（例如，连接丢失）时自动处理重新连接
    this.socket$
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
        next: (msg) => {
          // Forward received messages to our message subject
          this.messageSubject$.next(msg);
        },
        error: (err) => console.error('WebSocket subscription error:', err),
        complete: () => console.log('WebSocket subscription completed'),
      });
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
      this.socket$.next(message);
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
