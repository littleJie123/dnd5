import React, { useState } from 'react';
import UsersService from '../../services/UsersService';
import DialogHandle from './DialogHandle';
import RegDialog from './RegDialog';
import ErrorHandle from '../error/ErrorHandle';

const LoginDialog = () => {
  const [name, setName] = useState('');
  const [pswd, setPswd] = useState('');
  let usersService = UsersService.get()
  const handleLogin = async () => {
    if (!name || !pswd) {
      ErrorHandle.error('请输入用户名和密码');
      return;
    }
    if (await usersService.login(name, pswd)) {
      DialogHandle.close();
      console.log('11111');
    }

  };

  return (
    <div className="login-dialog-content">
      
        <div className="input-group">
          <label>用户名:</label>
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div className="input-group">
          <label>密码:</label>
          <input type="password" value={pswd} onChange={(e) => setPswd(e.target.value)} />
        </div>
        <div className="action-group">
          <button onClick={handleLogin}>登录</button>
          <span className="switch-link" onClick={() => DialogHandle.change({
            title: '用户注册',
            content: () => <RegDialog />
          })}>没有账号? 立即注册</span>
        </div>
      
    </div>
  );
};

export default LoginDialog;
