import React, { useState, useEffect } from 'react';
import UsersService from '../services/UsersService';
import DialogHandle from './dialog/DialogHandle';

import './TopMenu.css';
import type UsersVo from '../vo/UsersVo';
import EventBus from '../eventBus/EventBus';
import LoginDialog from './dialog/LoginDialog';

const TopMenu = () => {
  let usersService = UsersService.get()
  const [user, setUser] = useState<UsersVo | null>(usersService.getCurrentUser());
  
  useEffect(() => {
    const handleUserChange = (currentUser: UsersVo | null) => {
      setUser(currentUser);
    };

    return EventBus.onEvents([
      {event:usersService.USER_STATE_CHANGED, callback:handleUserChange}
    ]);
     
  }, []);

  return (
    <div className="top-menu">
      <div className="menu-left">DND5 Web MUD</div>
      <div className="menu-right">
        {user ? (
          <div className="user-info">
            <span>当前用户: {user.name}</span>
            <button onClick={() => usersService.logout()}>退出</button>
          </div>
        ) : (
          <button className="login-btn" onClick={() =>{
            console.log('aaaa');
            DialogHandle.open({
              title: '用户登录',
              content:LoginDialog 
            })
          }}>登录 / 注册</button>
        )}
      </div>
    </div>
  );
};

export default TopMenu;
