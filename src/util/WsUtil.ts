import ErrorHandle from "../components/error/ErrorHandle";

type Callback = ((param?: any) => void)
export default class WsUtil {


  private id: number = 1
  private socket: any = null;

  private idMap: { [key: number]: Callback } = {}
  private onConnects: Callback[] = [];
  private eventMap: { [key: string]: Callback[] } = {};
  private connecting: boolean;

  private host: string;
  setHost(host: string) {
    this.host = host;
  }

  on(event: string, callback: Callback) {
    if (!this.eventMap[event]) {
      this.eventMap[event] = [];
    }
    this.eventMap[event].push(callback);
  }

  post(url: string, param?: any):Promise<any> {
    let self = this;

    return new Promise((resolve, reject) => {
      function sendRequest() {
        self.idMap[self.id] = resolve;
        self.socket.send(JSON.stringify({

          msg: {
            id: self.id,
            url,
            param
          },
          eventType: 'S_Action'
        }))

        self.id++
      }
      if (this.socket == null || this.socket.readyState !== WebSocket.OPEN) {
        this.connect();
        this.onConnects.push(sendRequest);
      } else {
        sendRequest();
      }
    });

  }

  connect() {
    if (this.connecting) {
      return;
    }
    this.connecting = true; // 标记正在连接
    console.log('正在连接WebSocket服务器...');

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    let host = this.host;
    if (host == null) {
      host = window.location.host;
    }
    const socketUrl = `${protocol}//${host}`;
    const socket = new WebSocket(socketUrl);
    let self = this;
    socket.onopen = function (event) {
      console.log('已连接到WebSocket服务器');
      if (self.onConnects != null) {
        self.onConnects.forEach(callback => callback());
        self.onConnects = []; // 清空回调数组
        self.connecting = false; // 标记连接已建立
      }
    };

    socket.onmessage = function (event) {
      let data = JSON.parse(event.data);

      let id = data?.msg?.id;
      if (data.eventType == 'S_ActionResult' && id) {
        if (data.msg?.result) {
          let fun = self.idMap[id];
          if (!data.msg?.result.error) {
            if (fun) {
              fun(data.msg?.result);
            }
          } else {
            if (data.msg?.result?.message) {
              ErrorHandle.error(data.msg?.result?.message)
            }
            if (fun) {
              fun(null)
            }
          }
          delete self.idMap[id];
        }
      } else {
        if (data.eventType == 'S_Error') {
          ErrorHandle.error(data.msg?.message);
        }
      }


    };

    socket.onclose = function (event) {
      console.log('与WebSocket服务器的连接已关闭');
    };
    this.socket = socket;
  }

  static instance: WsUtil;
  static get() {
    if (!WsUtil.instance) {
      WsUtil.instance = new WsUtil();
    }
    return WsUtil.instance;
  }
}
