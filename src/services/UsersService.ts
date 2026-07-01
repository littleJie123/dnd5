import WsUtil from '../util/WsUtil';
import EventBus from '../eventBus/EventBus';

import ErrorHandle from '../components/error/ErrorHandle';
import type UsersVo from '../vo/UsersVo';
import Md5Util from '../util/Md5Util';

class UsersService {
  public  USER_STATE_CHANGED = 'USER_STATE_CHANGED';
  private currentUser: UsersVo   = null;

  /**
   * 获取当前登录用户
   */
  getCurrentUser(): UsersVo | null {
    return this.currentUser;
  }

  /**
   * 登录
   * @param userName 用户名
   * @param pswd 密码
   */
  async login(userName: string, pswd: string): Promise<UsersVo> {

    const result = await WsUtil.get().post('/free/loginUsers', this.changePswd({
      name: userName,
      pswd: pswd
    }));

    if (result) {
      this.currentUser = result.result as UsersVo;
      EventBus.emit(this.USER_STATE_CHANGED, this.currentUser);
      return this.currentUser;
    }


  }

  private changePswd(user:UsersVo):UsersVo{
    return {
      name:user.name,
      pswd:Md5Util.md5(`${user.name}|${user.pswd}`)
    }
  }
  /**
   * 注册
   * @param userName 用户名
   * @param pswd 密码
   */
  async register(userName: string, pswd: string): Promise<UsersVo> {

    const result = await WsUtil.get().post('/free/regUsers', this.changePswd({
      name: userName,
      pswd: pswd
    }));

    if (result) {
      this.currentUser = result.result as UsersVo;
      EventBus.emit(this.USER_STATE_CHANGED, this.currentUser);
      return this.currentUser;
    }


  }

  /**
   * 退出登录
   */
  logout(): void {
    this.currentUser = null;
    EventBus.emit(this.USER_STATE_CHANGED, null);
  }

  static ins:UsersService;
  static get():UsersService{
    if(this.ins == null){
      this.ins = new UsersService()
    }
    return this.ins;
  }
}

export default UsersService;
