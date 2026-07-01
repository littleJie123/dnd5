import React, { useState, useEffect } from 'react';
import EventBus from '../../eventBus/EventBus';
import ErrorHandle from './ErrorHandle';
import './ErrorToast.css';

interface ToastItem {
  id: number;
  message: string;
}

const ErrorToast = () => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  useEffect(() => {
    const handleShowError = (msg: string) => {
      const id = Date.now();
      const newToast = { id, message: msg };
      
      setToasts((prev) => [...prev, newToast]);

      // 3秒后自动移除
      setTimeout(() => {
        removeToast(id);
      }, 3000);
    };

    const removeToast = (id: number) => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    };

    EventBus.on(ErrorHandle.SHOW_ERROR_EVENT, handleShowError);

    return () => {
      EventBus.off(ErrorHandle.SHOW_ERROR_EVENT, handleShowError);
    };
  }, []);

  if (toasts.length === 0) return null;

  return (
    <div className="error-toast-container">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className="error-toast"
          onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
};

export default ErrorToast;
