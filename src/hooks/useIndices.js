import { useState, useEffect, useCallback } from 'react';

const INDICES = [
  { symbol: '^NSEI',    label: 'NIFTY 50' },
  { symbol: '^BSESN',   label: 'SENSEX' },
  { symbol: '^NSEBANK', label: 'BANK NIFTY' },
];

async function fetchIndex(symbol) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}`;
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0' },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const meta = json?.chart?.result?.[0]?.meta;
  if (!meta) throw new Error('No data');
  const price = meta.regularMarketPrice;
  const prevClose = meta.chartPreviousClose;
  const change = ((price - prevClose) / prevClose * 100).toFixed(2);
  return { price, change: parseFloat(change) };
}

export default function useIndices() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAll = useCallback(async () => {
    setError(null);
    if (data.length === 0) setLoading(true);
    try {
      const results = await Promise.all(
        INDICES.map(async idx => {
          const { price, change } = await fetchIndex(idx.symbol);
          return { ...idx, price, change };
        })
      );
      setData(results);
    } catch (e) {
      setError('Failed to load market data. Tap to retry.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
    const interval = setInterval(fetchAll, 300000); // refresh every 5 mins
    return () => clearInterval(interval);
  }, [fetchAll]);

  return { data, loading, error, retry: fetchAll };
}
