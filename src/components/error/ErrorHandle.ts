import EventBus from '../../eventBus/EventBus';

export default class ErrorHandle {
  public static SHOW_ERROR_EVENT = 'ERROR_SHOW';

  /**
   * 在右下角显示一条错误信息，过几秒后自动消失
   * @param msg 
   */
  static error(msg: string) {
    EventBus.emit(ErrorHandle.SHOW_ERROR_EVENT, msg);
  }
}