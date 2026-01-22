
export const ROWS = 3;
export const COLS = 3;

export const SYMBOLS_COUNT = {
    "💎": 2, // A
    "🎰": 4, // B
    "🍒": 6, // C
    "🍋": 8, // D
};

export const SYMBOL_VALUES = {
    "💎": 5,
    "🎰": 4,
    "🍒": 3,
    "🍋": 2,
};

export const spin = () => {
    const symbols = [];
    for (const [symbol, count] of Object.entries(SYMBOLS_COUNT)) {
        for (let i = 0; i < count; i++) {
            symbols.push(symbol);
        }
    }

    const reels = [];
    for (let i = 0; i < COLS; i++) {
        reels.push([]);
        const reelSymbols = [...symbols];
        for (let j = 0; j < ROWS; j++) {
            const randomIndex = Math.floor(Math.random() * reelSymbols.length);
            const selectedSymbol = reelSymbols[randomIndex];
            reels[i].push(selectedSymbol);
            reelSymbols.splice(randomIndex, 1);
        }
    }

    return reels;
};

export const transpose = (reels) => {
    const rows = [];
    for (let i = 0; i < ROWS; i++) {
        rows.push([]);
        for (let j = 0; j < COLS; j++) {
            rows[i].push(reels[j][i]);
        }
    }
    return rows;
};

export const getWinnings = (rows, bet, lines) => {
    let winnings = 0;
    let winningLines = [];

    for (let row = 0; row < lines; row++) {
        const symbols = rows[row];
        let allSame = true;

        for (const symbol of symbols) {
            if (symbol !== symbols[0]) {
                allSame = false;
                break;
            }
        }

        if (allSame) {
            winnings += bet * SYMBOL_VALUES[symbols[0]];
            winningLines.push(row);
        }
    }

    return { winnings, winningLines };
};
