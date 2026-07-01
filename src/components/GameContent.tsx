import '../pages/css/GameContent.css';

const GameContent = () => {
  return (
    <div className="game-content">
      <div className="location-header">
        <h1>遗忘之森 - 幽暗之径</h1>
      </div>
      
      <div className="content-section">
        <p>四周被参天的古树环绕，浓雾弥漫在脚下。空气中弥漫着潮湿的泥土气息和一种淡淡的腐烂味道。远处偶尔传来不知名生物的低吼声。</p>
      </div>

      <div className="card-section-left">
        <div className="card-container-left">
          <div className="game-card">👤 迷路的游吟诗人 (友好)</div>
          <div className="game-card">👤 潜行的哥布林 (敌对)</div>
          <div className="game-card">📦 生锈的铁钥匙</div>
          <div className="game-card">📦 枯萎的药草 x3</div>
        </div>
      </div>

      <div className="card-section">
        <div className="card-container">
          <div className="game-card">北：通往 枯萎之沼</div>
          <div className="game-card">南：返回 森林入口</div>
          <div className="game-card">东：深入 阴影地带</div>
        </div>
      </div>

      <div className="interaction-log">
        <div>[系统] 你进入了 幽暗之径。</div>
        <div>[环境] 浓雾让你感到一阵不安...</div>
        <div>[提示] 你发现地面上有一枚生锈的铁钥匙。</div>
        <div>_</div>
      </div>
    </div>
  );
};

export default GameContent;
