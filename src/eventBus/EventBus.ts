type CallBack = (data: any) => void

interface EventOpt{
  event:string;
  callback:CallBack
}
/**
 * EventBus 提供了一种简单的发布-订阅模式，
 * 用于在不直接依赖对方的情况下，在不同组件/服务之间传递消息。
 */
class EventBus {
  private events: Map<string, Array<(data: any) => void>> = new Map();


  onEvents(opts:EventOpt[]) {
    for(let opt of opts){
      this.on(opt.event,opt.callback)
    }
    return ()=>{
      this.offEvents(opts)
    };
  }

  offEvents(opts:EventOpt[]){
    for(let opt of opts){
      this.off(opt.event,opt.callback)
    }
  }

  /**
   * 订阅事件
   * @param event 事件名称
   * @param callback 事件触发时的回调函数
   */
  public on(event: string, callback: CallBack): void {
    if (!this.events.has(event)) {
      this.events.set(event, []);
    }
    this.events.get(event)?.push(callback);
  }

  /**
   * 取消订阅事件
   * @param event 事件名称
   * @param callback 要移除的回调函数
   */
  public off(event: string, callback: (data: any) => void): void {
    const callbacks = this.events.get(event);
    if (callbacks) {
      this.events.set(
        event,
        callbacks.filter((cb) => cb !== callback)
      );
    }
  }

  /**
   * 只订阅一次事件，触发后自动取消订阅
   * @param event 事件名称
   * @param callback 回调函数
   */
  public once(event: string, callback: (data: any) => void): void {
    const wrapper = (data: any) => {
      callback(data);
      this.off(event, wrapper);
    };
    this.on(event, wrapper);
  }

  /**
   * 触发事件，执行所有订阅该事件的回调
   * @param event 事件名称
   * @param data 传递给回调的数据
   */
  public emit(event: string, data?: any): void {
    const callbacks = this.events.get(event);
    if (callbacks) {
      callbacks.forEach((callback) => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error executing callback for event ${event}:`, error);
        }
      });
    }
  }

  /**
   * 清除所有订阅
   */
  public clear(): void {
    this.events.clear();
  }
}

// 导出单例，确保全应用使用同一个事件总线
export default new EventBus();
