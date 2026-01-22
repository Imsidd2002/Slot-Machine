
import { useState, useEffect, useRef } from 'react';
import { spin, transpose, getWinnings, ROWS, COLS } from './utils/gameLogic';
import './index.css';

function App() {
  const [balance, setBalance] = useState(0);
  const [lines, setLines] = useState(1);
  const [bet, setBet] = useState(1);
  const [reels, setReels] = useState([
    ['💎', '🎰', '🍒'],
    ['🎰', '🍒', '🍋'],
    ['🍒', '🍋', '💎']
  ]);
  const [isSpinning, setIsSpinning] = useState(false);
  const [winAmount, setWinAmount] = useState(null);
  const [history, setHistory] = useState([]);
  const [showDeposit, setShowDeposit] = useState(true);
  const [depositInput, setDepositInput] = useState('');

  const handleDeposit = (e) => {
    e.preventDefault();
    const amount = parseFloat(depositInput);
    if (!isNaN(amount) && amount > 0) {
      setBalance(amount);
      setShowDeposit(false);
    }
  };

  const handleSpin = () => {
    const totalBet = lines * bet;
    if (totalBet > balance) {
      alert("Insufficient balance!");
      return;
    }

    setBalance(prev => prev - totalBet);
    setIsSpinning(true);
    setWinAmount(null);

    // Simulate network delay/animation
    setTimeout(() => {
      const newReels = spin();
      const rows = transpose(newReels);
      const { winnings, winningLines } = getWinnings(rows, bet, lines);

      setReels(newReels);
      setIsSpinning(false);
      setWinAmount(winnings);

      if (winnings > 0) {
        setBalance(prev => prev + winnings);
      }

      setHistory(prev => [{
        id: Date.now(),
        bet: totalBet,
        win: winnings,
        time: new Date().toLocaleTimeString()
      }, ...prev].slice(0, 5));
    }, 1000);
  };

  return (
    <div className="app-container">
      {showDeposit && (
        <div className="deposit-overlay">
          <form className="deposit-card" onSubmit={handleDeposit}>
            <h2>Welcome to the Casino</h2>
            <p style={{ color: '#a0a0a0', marginBottom: '2rem' }}>Enter your starting balance to begin playing.</p>
            <div className="input-group">
              <input
                type="number"
                placeholder="0.00"
                value={depositInput}
                onChange={(e) => setDepositInput(e.target.value)}
                autoFocus
              />
            </div>
            <button className="spin-button" style={{ marginTop: '2rem' }}>Deposit Funds</button>
          </form>
        </div>
      )}

      <h1>Mega Casino Slots</h1>

      <div className="slot-machine">
        {winAmount > 0 && <div className="win-notif">+{winAmount}!</div>}

        <div className="reels-container">
          {reels.map((reel, i) => (
            <div key={i} className={`reel ${isSpinning ? 'spinning' : ''}`}>
              {reel.map((symbol, j) => (
                <div key={j} className="symbol">{symbol}</div>
              ))}
            </div>
          ))}
        </div>

        <div className="controls">
          <div className="input-group">
            <label>Lines (1-{ROWS})</label>
            <input
              type="number"
              min="1"
              max={ROWS}
              value={lines}
              onChange={(e) => setLines(Math.min(ROWS, Math.max(1, parseInt(e.target.value) || 1)))}
              disabled={isSpinning}
            />
          </div>
          <div className="input-group">
            <label>Bet Per Line</label>
            <input
              type="number"
              min="1"
              value={bet}
              onChange={(e) => setBet(Math.max(1, parseInt(e.target.value) || 1))}
              disabled={isSpinning}
            />
          </div>
          <button
            className="spin-button"
            onClick={handleSpin}
            disabled={isSpinning || balance < (lines * bet)}
          >
            {isSpinning ? 'Spinning...' : 'SPIN'}
          </button>
        </div>
      </div>

      <div className="stats-bar">
        <div className="stat-item">
          <span className="stat-label">Balance</span>
          <span className="stat-value">${balance.toFixed(2)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Total Bet</span>
          <span className="stat-value">${(lines * bet).toFixed(2)}</span>
        </div>
        <div className="stat-item">
          <span className="stat-label">Last Win</span>
          <span className="stat-value" style={{ color: winAmount > 0 ? '#4ade80' : '' }}>
            ${(winAmount || 0).toFixed(2)}
          </span>
        </div>
      </div>

      <div className="history-panel">
        <h3 style={{ textTransform: 'uppercase', letterSpacing: '2px', fontSize: '0.9rem', color: '#a0a0a0' }}>Recent History</h3>
        {history.map(item => (
          <div key={item.id} className="history-item">
            <span>{item.time}</span>
            <span>Bet: ${item.bet}</span>
            <span className={item.win > 0 ? 'history-win' : ''}>
              {item.win > 0 ? `Win: $${item.win}` : 'No Win'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
