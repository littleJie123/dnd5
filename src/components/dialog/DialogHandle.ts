import EventBus from '../../eventBus/EventBus';

export interface DialogOptions {
  title?: string;
  content: React.ComponentType;

}

/**
 * DialogHandle 负责管理对话框的显示逻辑。
 * 它通过 EventBus 与 Dialog 组件通信，实现解耦。
 */
class DialogHandle {
  public static OPEN_EVENT = 'DIALOG_OPEN';
  public static CLOSE_EVENT = 'DIALOG_CLOSE';
  public static CHANGE_EVENT = 'DIALOG_CHANGE';

  /**
   * 打开对话框
   * @param options 对话框配置项
   */
  public static open(options: DialogOptions): void {
    EventBus.emit(DialogHandle.OPEN_EVENT, options);
  }

  /**
   * 更新当前打开的对话框内容/标题
   * @param options 需要修改的部分配置
   */
  public static change(options: Partial<DialogOptions>): void {
    EventBus.emit(DialogHandle.CHANGE_EVENT, options);
  }

  /**
   * 关闭当前对话框
   */
  public static close(): void {
    EventBus.emit(DialogHandle.CLOSE_EVENT);
  }
}

export default DialogHandle;
