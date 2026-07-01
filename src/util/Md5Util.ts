import CryptoJS from 'crypto-js';

export default class Md5Util {
  /**
   * 生成md5字符串
   * @param str 
   */
  static md5(str: string): string {
    return CryptoJS.MD5(str).toString();
  }
}