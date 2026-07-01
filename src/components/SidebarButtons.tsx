import '../pages/css/SidebarButtons.css';

interface SidebarButtonsProps {
  onNavigate: (page: string) => void;
}

const SidebarButtons = ({ onNavigate }: SidebarButtonsProps) => {
  return (
    <div className="sidebar">
      <button>📜 任务日志</button>
      <button>⚔️ 装备</button>
      <button>👤 人物</button>
      <button>✨ 魔法</button>
      
      <div style={{ 
        marginTop: 'auto', 
        width: '100%', 
        paddingBottom: '10px',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
      }}>
        <button 
          onClick={() => onNavigate('test')}
          style={{ borderColor: '#555', color: '#aaa' }}
        >
          🛠️ 测试页面
        </button>
      </div>
    </div>
  );
};

export default SidebarButtons;
