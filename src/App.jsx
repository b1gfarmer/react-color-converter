import { useEffect, useState } from 'react';

function App() {
  const [hex, setHex] = useState('');
  const [result, setResult] = useState('');

  useEffect(() => {
    if (hex.length !== 7) {
      setResult('');
      document.body.style.backgroundColor = '#ffffff';
      return;
    }

    const isValidHex = /^#[0-9A-Fa-f]{6}$/.test(hex);

    if (!isValidHex) {
      setResult('Ошибка!');
      document.body.style.backgroundColor = '#ad0b0bff';
      return;
    }

    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);

    setResult(`rgb(${r}, ${g}, ${b})`);
    document.body.style.backgroundColor = hex;
  }, [hex]);

  return (
    <div className="page">
      <div className="converter">
        <input
          type="text"
          value={hex}
          onChange={(e) => setHex(e.target.value)}
          placeholder="#RRGGBB"
          maxLength={7}
        />
        {result && (
          <div className="result">
            {result}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
