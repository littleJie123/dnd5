import React, { useState, useEffect } from 'react';
import DialogHandle, { type DialogOptions } from './DialogHandle';
import EventBus from '../../eventBus/EventBus';
import './Dialog.css';

const Dialog = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<DialogOptions>(null);

  useEffect(() => {
    const handleOpen = (opts: any) => {
      setOptions(opts);
      setIsOpen(true);
    };

    const handleClose = () => {
      setIsOpen(false);
    };

    const handleChange = (partialOpts: any) => {
      setOptions((prev) => (prev ? { ...prev, ...partialOpts } : null));
    };

    return EventBus.onEvents([
      {
        event: DialogHandle.OPEN_EVENT, callback: handleOpen
      },
      {
        event: DialogHandle.CLOSE_EVENT, callback: handleClose
      },
      {
        event: DialogHandle.CHANGE_EVENT, callback: handleChange
      }
    ]);
  }, []);

  if (!isOpen) return null;
  let Fun: React.ComponentType = options?.content;
  if (Fun == null) {
    Fun = function () {
      return <></>
    }
  }

  return (
    <div className="dialog-overlay" onClick={() => DialogHandle.close()}>
      <div className="dialog-container" onClick={(e) => e.stopPropagation()}>
        <div className="dialog-header">
          {options?.title && <h2>{options.title}</h2>}
          <button className="close-btn" onClick={() => DialogHandle.close()}>
            &times;
          </button>
        </div>
        <div className="dialog-body">
          <Fun />
        </div>
      </div>
    </div>
  );
};

export default Dialog;
