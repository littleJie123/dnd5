import React, { useState, useEffect } from 'react';
import DialogHandle from '../components/dialog/DialogHandle';
import EventBus from '../eventBus/EventBus';
import DialogTest from './test/DialogTest';
import WsUtilTest from './test/WsUtilTest';
import ErrorToastTest from './test/ErrorToastTest';

interface TestPageProps {
  onBack: () => void;
}
interface TestCase{
  name:string;
  content:React.ComponentType
}
const TestPage = ({ onBack }: TestPageProps) => {
  
  let testCases:TestCase[] = [
    {name:"DialogTest",content:DialogTest},
    {name:"WsUtilTest",content:WsUtilTest},
    {name:"ErrorToastTest",content:ErrorToastTest}
  ]
  let [testCase,setTestCase] = useState<TestCase>() 

  function buildContent(){
    if(testCase == null){
      return (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '20px',
          padding: '20px 0'
        }}>
          {
            testCases.map((tc, index)=>(
              <div 
                key={index}
                onClick={() => setTestCase(tc)}
                className="game-card" 
                style={{ 
                  cursor: 'pointer', 
                  padding: '20px', 
                  textAlign: 'center',
                  fontWeight: 'bold',
                  fontSize: '16px'
                }}
              >
                🛠️ {tc.name}
              </div>
            ))
          }
        </div>
      )
    }else{
      let Content = testCase.content
      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', width: '100%' }}>
          <button 
            onClick={() => setTestCase(null)}
            style={{ 
              alignSelf: 'flex-start',
              padding: '8px 16px', 
              cursor: 'pointer', 
              backgroundColor: 'var(--bg-panel)', 
              color: 'var(--text-main)',
              border: '1px solid var(--border-color)',
              borderRadius: '8px',
              transition: 'all 0.2s ease'
            }}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = 'var(--hover-color)')}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-panel)')}
          >
            ← 返回列表
          </button>
          <div style={{ 
            padding: '20px', 
            background: 'var(--bg-panel)', 
            borderRadius: '12px', 
            border: '1px solid var(--border-color)',
            minHeight: '300px'
          }}>
            <Content/>
          </div>
        </div>
      )
    }
  }
  return (
    <div style={{ padding: '30px', color: 'var(--text-main)', height: '100%', overflowY: 'auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>🛠️ Component Sandbox</h1>
        <button 
          onClick={onBack}
          style={{ 
            padding: '8px 16px', 
            cursor: 'pointer', 
            backgroundColor: 'var(--bg-panel)', 
            color: 'var(--text-main)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px'
          }}
        >
          返回主界面
        </button>
      </div>
      {buildContent()}
    </div>
  );
};

export default TestPage;
