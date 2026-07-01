import React, { useState } from 'react';
import UsersService from '../../services/UsersService';
import DialogHandle from './DialogHandle';
import LoginDialog from './LoginDialog';
import ErrorHandle from '../error/ErrorHandle';

const RegDialog = () => {
  const [name, setName] = useState('');
  const [pswd, setPswd] = useState('');
  let usersService = UsersService.get()
  const handleReg = async () => {
    if (!name || !pswd) {
      ErrorHandle.error('请输入用户名和密码');
      return;
    }

    if (await usersService.register(name, pswd)) {
      ErrorHandle.error('注册成功，请登录');
      DialogHandle.change({
        title: '用户登录',
        content: () => <LoginDialog />
      });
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
        <button onClick={handleReg}>注册</button>
        <span className="switch-link" onClick={() => DialogHandle.change({
          title: '用户登录',
          content: () => <LoginDialog />
        })}>已有账号? 直接登录</span>
      </div>
    </div>
  );
};

export default RegDialog;
