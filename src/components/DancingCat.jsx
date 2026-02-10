import { useState, useEffect } from 'react';
import catImage from '../assets/images/cat.svg';
import '../styles/animations.css';

function DancingCat() {
  const [isDancing, setIsDancing] = useState(true);

  const toggleDance = () => {
    setIsDancing(!isDancing);
  };

  // 키보드 네비게이션: 스페이스바로 토글
  useEffect(() => {
    const handleKeyPress = (event) => {
      if (event.code === 'Space') {
        event.preventDefault();
        toggleDance();
      }
    };

    window.addEventListener('keydown', handleKeyPress);

    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [isDancing]);

  return (
    <div className="dancing-cat-container">
      <div className="cat-wrapper">
        <img
          src={catImage}
          alt="Dancing Cat"
          className={`cat ${isDancing ? 'dancing' : ''}`}
        />
      </div>
      <button
        onClick={toggleDance}
        className="control-button"
        aria-label={isDancing ? 'Stop dancing' : 'Start dancing'}
      >
        {isDancing ? '🛑 멈추기' : '💃 춤추기'}
      </button>
      <h1 className="title">댄싱 고양이</h1>
      <p className="subtitle">버튼을 클릭하거나 스페이스바를 눌러 춤을 제어하세요!</p>
    </div>
  );
}

export default DancingCat;
