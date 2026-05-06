export const DISCLAIMER_TEXT =
  'Disclaimer: I am not a SEBI Registered Investment Advisor. This app is for educational purposes only. Any analysis shared (Nifty, Bank Nifty, etc.) is for learning and is not a buy/sell recommendation. Trading involves risk.';

export const CANDLESTICK_PATTERNS = [
  {
    id: '1',
    name: 'Hammer',
    emoji: '🔨',
    type: 'Bullish',
    definition:
      'A hammer is a bullish reversal pattern that forms during a downtrend. It has a small body at the top and a long lower shadow at least 2x the body size.',
    psychology:
      'Sellers pushed price down aggressively, but buyers stepped in strongly and pushed it back up near the open — signaling a potential reversal.',
    signal: 'Bullish Reversal',
  },
  {
    id: '2',
    name: 'Shooting Star',
    emoji: '⭐',
    type: 'Bearish',
    definition:
      'A shooting star is a bearish reversal pattern that forms during an uptrend. It has a small body at the bottom and a long upper shadow.',
    psychology:
      'Buyers pushed price up sharply, but sellers overwhelmed them and drove price back down — signaling exhaustion of the uptrend.',
    signal: 'Bearish Reversal',
  },
  {
    id: '3',
    name: 'Doji',
    emoji: '➕',
    type: 'Neutral',
    definition:
      'A Doji forms when the open and close prices are virtually equal, creating a cross or plus sign shape.',
    psychology:
      'Neither buyers nor sellers are in control — the market is in indecision. Often signals a trend reversal when appearing after a strong move.',
    signal: 'Indecision / Reversal',
  },
  {
    id: '4',
    name: 'Engulfing',
    emoji: '📊',
    type: 'Bullish/Bearish',
    definition:
      'A two-candle pattern where the second candle completely engulfs the body of the first. Bullish engulfing appears at bottoms; bearish at tops.',
    psychology:
      'A complete takeover by the opposing side — strong momentum shift indicating the prior trend may be ending.',
    signal: 'Strong Reversal',
  },
  {
    id: '5',
    name: 'Morning Star',
    emoji: '🌅',
    type: 'Bullish',
    definition:
      'A three-candle bullish reversal pattern: a large bearish candle, a small-bodied candle (gap down), and a large bullish candle.',
    psychology:
      'After a strong sell-off, indecision appears, then buyers take full control — a classic bottom reversal signal.',
    signal: 'Bullish Reversal',
  },
  {
    id: '6',
    name: 'Evening Star',
    emoji: '🌆',
    type: 'Bearish',
    definition:
      'A three-candle bearish reversal pattern: a large bullish candle, a small-bodied candle (gap up), and a large bearish candle.',
    psychology:
      'After a strong rally, indecision appears at the top, then sellers take control — a classic top reversal signal.',
    signal: 'Bearish Reversal',
  },
  {
    id: '7',
    name: 'Marubozu',
    emoji: '📈',
    type: 'Bullish/Bearish',
    definition:
      'A full-bodied candle with no shadows. A bullish Marubozu opens at the low and closes at the high; bearish is the opposite.',
    psychology:
      'Complete dominance by one side throughout the session — one of the strongest single-candle signals of momentum.',
    signal: 'Strong Momentum',
  },
  {
    id: '8',
    name: 'Harami',
    emoji: '🕯️',
    type: 'Bullish/Bearish',
    definition:
      'A two-candle pattern where a small candle is contained within the body of the previous large candle.',
    psychology:
      'The dominant trend is losing momentum. The small inside candle shows hesitation — a potential reversal or pause signal.',
    signal: 'Trend Weakening',
  },
];
