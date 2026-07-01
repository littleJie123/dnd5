import React from 'react';
import DialogHandle from '../../components/dialog/DialogHandle';

function Test1() {
  return (
    <>
      <div>'test1'</div>
      <button onClick={()=>DialogHandle.change({title:'test2',content:Test2})}>change</button>
    </>
  )
}

function Test2() {
  return (
    <>
      <div>'test2'</div>
      <button onClick={()=>DialogHandle.change({title:'test1',content:Test1})}>change</button>
    </>
  )
}
/**
 * DialogTest 组件旨在被作为 Dialog 的 content 渲染。
 * 它提供了一组按钮来测试 DialogHandle.change 的实时更新能力。
 */
const DialogTest = () => {
  return (
    <div style={{
      gap: '15px',
      padding: '10px 0'
    }}>


      
        <button
          onClick={() => DialogHandle.open({ title: 'test1', content: Test1 })}
          style={{ padding: '8px', cursor: 'pointer', backgroundColor: 'var(--bg-panel)', color: 'white', border: '1px solid var(--border-color)', borderRadius: '4px' }}
        >
          open
        </button>

        

 
    </div>
  );
};

export default DialogTest;

