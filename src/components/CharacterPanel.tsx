import '../pages/css/CharacterPanel.css';

const CharacterPanel = () => {
  const characters = [
    { name: '艾尔文', class: '圣骑士', hp: '45/45', mp: '10/10' },
    { name: '莉亚', class: '法师', hp: '28/30', mp: '50/60' },
    { name: '格罗姆', class: '战士', hp: '60/60', mp: '5/5' },
  ];

  return (
    <div className="character-panel">
      <h3>我的角色</h3>
      {characters.map((char, index) => (
        <div key={index} className="character-card">
          <span className="card-name">{char.name} - {char.class}</span>
          <div className="card-stats">
            <span>HP: {char.hp}</span>
            <span>MP: {char.mp}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CharacterPanel;
