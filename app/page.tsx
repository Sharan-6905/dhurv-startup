"use client";

import React, { useState, useEffect } from 'react';
import styles from './page.module.css';

// --- Icons (Inline SVGs) ---
const IconLogo = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>;
const IconChat = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const IconActivity = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>; // Stocks
const IconCalculator = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="16" y1="14" x2="16" y2="18"/><path d="M8 10h.01"/><path d="M12 10h.01"/><path d="M16 10h.01"/><path d="M8 14h.01"/><path d="M12 14h.01"/><path d="M8 18h.01"/><path d="M12 18h.01"/></svg>;
const IconNews = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8V6Z"/></svg>;
const IconStar = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
const IconPieChart = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>;
const IconSearch = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>;
const IconBell = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>;
const IconSettings = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-2.82.33 1.65 1.65 0 0 0-.1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-2.82 1.65 1.65 0 0 0-1.51-.1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 2.82-.33 1.65 1.65 0 0 0 .1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 2.82 1.65 1.65 0 0 0 1.51.1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>;
const IconPlus = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>;
const IconHistoryChat = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const IconUser = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
const IconSend = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;

// --- Subcomponents ---

const MarketNews = () => {
  const [news, setNews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => {
        setNews(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className={styles.newsWrapper}>
      <div className={styles.newsHeader}>
        <span>Latest Market News</span>
      </div>
      {loading ? (
        <div>Loading news...</div>
      ) : (
        <div className={styles.newsGrid}>
          {news.map((item, i) => (
            <div key={i} className={styles.newsCard}>
              <div className={styles.newsImageWrapper}>
                {item.image ? (
                  <img src={item.image} alt={item.headline} className={styles.newsImage} />
                ) : (
                  <div className={styles.newsImagePlaceholder}>📰</div>
                )}
              </div>
              <div className={styles.newsContent}>
                <div className={styles.newsMeta}>
                  <span>{item.category}</span>
                  <span>{new Date(item.datetime * 1000).toLocaleDateString()}</span>
                </div>
                <div className={styles.newsHeadline}>{item.headline}</div>
                <div className={styles.newsSummary}>{item.summary}</div>
                <div className={styles.newsFooter}>
                  <span>{item.source}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const CompoundInterestCalc = () => {
  const [principal, setPrincipal] = useState(10000);
  const [monthly, setMonthly] = useState(500);
  const [rate, setRate] = useState(8);
  const [years, setYears] = useState(10);

  const months = years * 12;
  const monthlyRate = rate / 100 / 12;
  
  const futureValue = principal * Math.pow(1 + monthlyRate, months) + 
                      monthly * ((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate);
  
  const totalInvested = principal + (monthly * months);
  const totalInterest = futureValue - totalInvested;

  return (
    <div className={styles.calcLayout}>
      <div className={styles.calcInputSection}>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Initial Principal ($)</label>
          <input type="number" className={styles.calcInput} value={principal} onChange={e => setPrincipal(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Monthly Contribution ($)</label>
          <input type="number" className={styles.calcInput} value={monthly} onChange={e => setMonthly(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Annual Interest Rate (%)</label>
          <input type="number" className={styles.calcInput} value={rate} onChange={e => setRate(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Years to Grow</label>
          <input type="number" className={styles.calcInput} value={years} onChange={e => setYears(Number(e.target.value))} />
        </div>
      </div>
      <div className={styles.calcResultSection}>
        <div className={styles.calcResultCard}>
          <span className={styles.calcResultLabel}>Projected Future Value</span>
          <span className={styles.calcResultValue}>${futureValue.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
          <div className={styles.calcDivider}></div>
          <div className={styles.calcResultGrid}>
            <div className={styles.calcResultDetail}>
              <span className={styles.calcResultDetailLabel}>Total Invested</span>
              <span className={styles.calcResultDetailValue}>${totalInvested.toLocaleString()}</span>
            </div>
            <div className={styles.calcResultDetail}>
              <span className={styles.calcResultDetailLabel}>Total Interest</span>
              <span className={styles.calcResultDetailValue}>${totalInterest.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PositionSizeCalc = () => {
  const [accountSize, setAccountSize] = useState(50000);
  const [riskPct, setRiskPct] = useState(1);
  const [entryPrice, setEntryPrice] = useState(150);
  const [stopLoss, setStopLoss] = useState(140);

  const riskAmount = accountSize * (riskPct / 100);
  const riskPerShare = entryPrice - stopLoss;
  const shares = riskPerShare > 0 ? Math.floor(riskAmount / riskPerShare) : 0;
  const positionValue = shares * entryPrice;

  return (
    <div className={styles.calcLayout}>
      <div className={styles.calcInputSection}>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Account Size ($)</label>
          <input type="number" className={styles.calcInput} value={accountSize} onChange={e => setAccountSize(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Risk (%)</label>
          <input type="number" className={styles.calcInput} value={riskPct} onChange={e => setRiskPct(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Entry Price ($)</label>
          <input type="number" className={styles.calcInput} value={entryPrice} onChange={e => setEntryPrice(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Stop Loss Price ($)</label>
          <input type="number" className={styles.calcInput} value={stopLoss} onChange={e => setStopLoss(Number(e.target.value))} />
        </div>
      </div>
      <div className={styles.calcResultSection}>
        <div className={styles.calcResultCard}>
          <span className={styles.calcResultLabel}>Recommended Position Size</span>
          <span className={styles.calcResultValue}>{shares} Shares</span>
          <div className={styles.calcDivider}></div>
          <div className={styles.calcResultGrid}>
            <div className={styles.calcResultDetail}>
              <span className={styles.calcResultDetailLabel}>Capital Required</span>
              <span className={styles.calcResultDetailValue}>${positionValue.toLocaleString()}</span>
            </div>
            <div className={styles.calcResultDetail}>
              <span className={styles.calcResultDetailLabel}>Capital at Risk</span>
              <span className={styles.calcResultDetailValue}>${riskAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DCFCalc = () => {
  const [fcf, setFcf] = useState(1000000);
  const [growth, setGrowth] = useState(5);
  const [discount, setDiscount] = useState(10);
  const [terminal, setTerminal] = useState(3);
  const [shares, setShares] = useState(100000);

  let pvTotal = 0;
  let currentFcf = fcf;
  for (let i = 1; i <= 5; i++) {
    currentFcf *= (1 + growth / 100);
    pvTotal += currentFcf / Math.pow(1 + discount / 100, i);
  }
  
  const terminalValue = (currentFcf * (1 + terminal / 100)) / ((discount / 100) - (terminal / 100));
  const pvTerminal = terminalValue / Math.pow(1 + discount / 100, 5);
  const intrinsicTotal = pvTotal + pvTerminal;
  const valuePerShare = shares > 0 ? intrinsicTotal / shares : 0;

  return (
    <div className={styles.calcLayout}>
      <div className={styles.calcInputSection}>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Current Free Cash Flow ($)</label>
          <input type="number" className={styles.calcInput} value={fcf} onChange={e => setFcf(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Est. Growth Rate 1-5y (%)</label>
          <input type="number" className={styles.calcInput} value={growth} onChange={e => setGrowth(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Discount Rate (%)</label>
          <input type="number" className={styles.calcInput} value={discount} onChange={e => setDiscount(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Terminal Growth Rate (%)</label>
          <input type="number" className={styles.calcInput} value={terminal} onChange={e => setTerminal(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Shares Outstanding</label>
          <input type="number" className={styles.calcInput} value={shares} onChange={e => setShares(Number(e.target.value))} />
        </div>
      </div>
      <div className={styles.calcResultSection}>
        <div className={styles.calcResultCard}>
          <span className={styles.calcResultLabel}>Intrinsic Value Per Share</span>
          <span className={styles.calcResultValue}>${valuePerShare.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
          <div className={styles.calcDivider}></div>
          <div className={styles.calcResultGrid}>
            <div className={styles.calcResultDetail}>
              <span className={styles.calcResultDetailLabel}>Total Business Value</span>
              <span className={styles.calcResultDetailValue}>${intrinsicTotal.toLocaleString(undefined, {maximumFractionDigits: 0})}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const MortgageCalc = () => {
  const [loan, setLoan] = useState(300000);
  const [rate, setRate] = useState(6.5);
  const [years, setYears] = useState(30);

  const months = years * 12;
  const monthlyRate = rate / 100 / 12;
  
  let monthlyPayment = 0;
  if (monthlyRate === 0) {
    monthlyPayment = loan / months;
  } else {
    monthlyPayment = loan * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
  }

  const totalPaid = monthlyPayment * months;
  const totalInterest = totalPaid - loan;

  return (
    <div className={styles.calcLayout}>
      <div className={styles.calcInputSection}>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Loan Amount ($)</label>
          <input type="number" className={styles.calcInput} value={loan} onChange={e => setLoan(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Annual Interest Rate (%)</label>
          <input type="number" className={styles.calcInput} value={rate} onChange={e => setRate(Number(e.target.value))} />
        </div>
        <div className={styles.calcFormGroup}>
          <label className={styles.calcLabel}>Term (Years)</label>
          <input type="number" className={styles.calcInput} value={years} onChange={e => setYears(Number(e.target.value))} />
        </div>
      </div>
      <div className={styles.calcResultSection}>
        <div className={styles.calcResultCard}>
          <span className={styles.calcResultLabel}>Fixed Monthly Payment</span>
          <span className={styles.calcResultValue}>${monthlyPayment.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
          <div className={styles.calcDivider}></div>
          <div className={styles.calcResultGrid}>
            <div className={styles.calcResultDetail}>
              <span className={styles.calcResultDetailLabel}>Total Principal</span>
              <span className={styles.calcResultDetailValue}>${loan.toLocaleString()}</span>
            </div>
            <div className={styles.calcResultDetail}>
              <span className={styles.calcResultDetailLabel}>Total Interest Paid</span>
              <span className={styles.calcResultDetailValue}>${totalInterest.toLocaleString(undefined, {maximumFractionDigits: 2})}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CalculatorsDashboard = () => {
  const [activeCalc, setActiveCalc] = useState('compound');

  return (
    <div className={styles.calcWrapper}>
      <div className={styles.calcHeader}>
        <div className={styles.calcTitle}>Financial Calculators</div>
        <div className={styles.calcTabs}>
          <button className={`${styles.calcTabBtn} ${activeCalc === 'compound' ? styles.active : ''}`} onClick={() => setActiveCalc('compound')}>Compound Interest</button>
          <button className={`${styles.calcTabBtn} ${activeCalc === 'position' ? styles.active : ''}`} onClick={() => setActiveCalc('position')}>Position Size</button>
          <button className={`${styles.calcTabBtn} ${activeCalc === 'dcf' ? styles.active : ''}`} onClick={() => setActiveCalc('dcf')}>DCF Estimator</button>
          <button className={`${styles.calcTabBtn} ${activeCalc === 'mortgage' ? styles.active : ''}`} onClick={() => setActiveCalc('mortgage')}>Mortgage / Loan</button>
        </div>
      </div>
      
      {activeCalc === 'compound' && <CompoundInterestCalc />}
      {activeCalc === 'position' && <PositionSizeCalc />}
      {activeCalc === 'dcf' && <DCFCalc />}
      {activeCalc === 'mortgage' && <MortgageCalc />}
    </div>
  );
};

const TickerTape = () => (
  <div className={styles.tickerTape}>
    <div className={styles.tickerItem}><span className={styles.tickerSymbol}>TSLA</span><span className={styles.tickerPrice}>$242.80</span><span className={styles.tickerNeg}>-0.8%</span></div>
    <div className={styles.tickerItem}><span className={styles.tickerSymbol}>NVDA</span><span className={styles.tickerPrice}>$487.21</span><span className={styles.tickerPos}>+3.1%</span></div>
    <div className={styles.tickerItem}><span className={styles.tickerSymbol}>BTC</span><span className={styles.tickerPrice}>$67,432</span><span className={styles.tickerPos}>+2.4%</span></div>
    <div className={styles.tickerItem}><span className={styles.tickerSymbol}>S&P</span><span className={styles.tickerPrice}>$5,234</span><span className={styles.tickerPos}>+0.4%</span></div>
    <div className={styles.tickerItem}><span className={styles.tickerSymbol}>NDQ</span><span className={styles.tickerPrice}>$18,234</span><span className={styles.tickerPos}>+0.8%</span></div>
    <div className={styles.tickerItem}><span className={styles.tickerSymbol}>AAPL</span><span className={styles.tickerPrice}>$189.34</span><span className={styles.tickerPos}>+1.2%</span></div>
    {/* Duplicate for marquee effect illusion if needed */}
    <div className={styles.tickerItem}><span className={styles.tickerSymbol}>TSLA</span><span className={styles.tickerPrice}>$242.80</span><span className={styles.tickerNeg}>-0.8%</span></div>
  </div>
);

const FloatingDock = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => (
  <nav className={styles.floatingDock}>
    <div className={styles.dockBrand}><IconLogo /></div>
    <div className={styles.dockDivider}></div>
    
    <div className={`${styles.dockItem} ${activeTab === 'chat' ? styles.active : ''}`} onClick={() => setActiveTab('chat')}>
      <div className={styles.dockIcon}><IconChat /></div>
      <span className={styles.dockLabel}>AI Chat</span>
    </div>
    
    <div className={`${styles.dockItem} ${activeTab === 'stocks' ? styles.active : ''}`} onClick={() => setActiveTab('stocks')}>
      <div className={styles.dockIcon}><IconActivity /></div>
      <span className={styles.dockLabel}>Stocks</span>
    </div>
    
    <div className={`${styles.dockItem} ${activeTab === 'calculators' ? styles.active : ''}`} onClick={() => setActiveTab('calculators')}>
      <div className={styles.dockIcon}><IconCalculator /></div>
      <span className={styles.dockLabel}>Calculators</span>
    </div>
    
    <div className={`${styles.dockItem} ${activeTab === 'news' ? styles.active : ''}`} onClick={() => setActiveTab('news')}>
      <div className={styles.dockIcon}><IconNews /></div>
      <span className={styles.dockLabel}>Market News</span>
    </div>
    
    <div className={styles.dockItem}>
      <div className={styles.dockIcon}><IconStar /></div>
      <span className={styles.dockLabel}>Watchlist</span>
    </div>
    
    <div className={styles.dockItem}>
      <div className={styles.dockIcon}><IconPieChart /></div>
      <span className={styles.dockLabel}>Portfolio</span>
    </div>
  </nav>
);

const HistorySidebar = () => (
  <aside className={styles.historySidebar}>
    <div className={styles.historyHeader}>
      <span>HISTORY</span>
      <button className={styles.historyAddBtn}><IconPlus /></button>
    </div>
    <div className={styles.historyList}>
      {/* History items will appear here */}
    </div>
  </aside>
);

const HeaderControls = () => (
  <div className={styles.headerControls}>
    <div className={styles.searchBox}>
      <IconSearch />
      <input type="text" placeholder="Quick search stocks..." className={styles.searchInput} />
    </div>
    <button className={styles.iconBtn}><IconBell /></button>
    <button className={styles.iconBtn}><IconSettings /></button>
    <div className={styles.avatar}>F</div>
  </div>
);

const StockDashboard = () => {
  const [symbol, setSymbol] = useState('AAPL');
  const [inputVal, setInputVal] = useState('AAPL');
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchStock = async (query: string) => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/stock?symbol=${query}`);
      const json = await res.json();
      if (res.ok) {
        setData(json);
      } else {
        setError(json.error || 'Failed to fetch');
        setData(null);
      }
    } catch (e) {
      setError('Network error');
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchStock(symbol);
  }, [symbol]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputVal.trim()) {
      setSymbol(inputVal.trim().toUpperCase());
    }
  };

  const isPositive = data && data.d >= 0;

  return (
    <div className={styles.stockWrapper}>
      <div className={styles.stockHeader}>
        <div className={styles.calcTitle}>Active Quote Terminal</div>
        <form className={styles.stockSearchBox} onSubmit={handleSearch}>
          <input 
            type="text" 
            className={styles.stockSearchInput}
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Enter Ticker (e.g., TSLA)"
          />
          <button type="submit" className={styles.stockSearchBtn}>
            <IconSearch />
          </button>
        </form>
      </div>

      <div className={styles.stockMain}>
        {loading && <div>Fetching secure uplink for {symbol}...</div>}
        {error && <div style={{color: 'var(--accent-red)'}}>{error}</div>}
        
        {!loading && data && !error && (
          <>
            <div className={styles.stockPriceRow}>
              <div className={styles.stockSymbol}>{symbol}</div>
              <div className={styles.stockQuote}>${data.c.toFixed(2)}</div>
              <div className={`${styles.stockChange} ${isPositive ? styles.stockChangePos : styles.stockChangeNeg}`}>
                {isPositive ? '+' : ''}{data.d.toFixed(2)} ({isPositive ? '+' : ''}{data.dp.toFixed(2)}%)
              </div>
            </div>

            <div className={styles.stockChartContainer}>
              <svg className={styles.dummyChart} preserveAspectRatio="none" viewBox="0 0 100 50">
                {isPositive ? (
                  <path className={styles.dummyChartPath} d="M0 50 L10 40 L20 45 L30 30 L40 35 L50 20 L60 25 L70 10 L80 15 L90 5 L100 0 L100 50 Z" />
                ) : (
                  <path className={styles.dummyChartPath} d="M0 0 L10 10 L20 5 L30 20 L40 15 L50 30 L60 25 L70 40 L80 35 L90 45 L100 50 L100 50 L0 50 Z" fill="rgba(255, 0, 85, 0.1)" stroke="var(--accent-red)" />
                )}
              </svg>
            </div>

            <div className={styles.stockGrid}>
              <div className={styles.stockMetric}>
                <span className={styles.stockMetricLabel}>Open</span>
                <span className={styles.stockMetricValue}>${data.o.toFixed(2)}</span>
              </div>
              <div className={styles.stockMetric}>
                <span className={styles.stockMetricLabel}>High</span>
                <span className={styles.stockMetricValue}>${data.h.toFixed(2)}</span>
              </div>
              <div className={styles.stockMetric}>
                <span className={styles.stockMetricLabel}>Low</span>
                <span className={styles.stockMetricValue}>${data.l.toFixed(2)}</span>
              </div>
              <div className={styles.stockMetric}>
                <span className={styles.stockMetricLabel}>Prev Close</span>
                <span className={styles.stockMetricValue}>${data.pc.toFixed(2)}</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

// --- Main Page Component ---

export default function TerminalUI() {
  const [mounted, setMounted] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');

  useEffect(() => {
    setMounted(true);
    // Dark mode enforced for Terminal UI
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  if (!mounted) return null;

  return (
    <div className={styles.container}>
      <TickerTape />
      
      <div className={styles.mainLayout}>
        <FloatingDock activeTab={activeTab} setActiveTab={setActiveTab} />
        
        <main className={styles.workspace}>
          <header className={styles.header}>
            <div className={styles.headerTitle}>
              <span>AI Financial Assistant</span>
            </div>
            <HeaderControls />
          </header>

          <div className={styles.workspaceMain}>
            {activeTab === 'chat' ? (
              <>
                <HistorySidebar />

                <section className={styles.chatArea}>
                  <div className={styles.chatMessages}>
                    {/* Messages will appear here */}
                  </div>

                  <div className={styles.inputContainer}>
                    <div className={styles.inputBox}>
                      <IconLogo />
                      <input 
                        type="text" 
                        placeholder="Ask about stocks, finance concepts, or run calculations..." 
                        className={styles.chatInput}
                      />
                      <button className={styles.inputIconBtn}>
                        <IconSend />
                      </button>
                    </div>
                    <div className={styles.disclaimer}>
                      ProjectX provides market insights, not investment advice. Always do your own research.
                    </div>
                  </div>
                </section>
              </>
            ) : activeTab === 'stocks' ? (
              <StockDashboard />
            ) : activeTab === 'news' ? (
              <MarketNews />
            ) : activeTab === 'calculators' ? (
              <CalculatorsDashboard />
            ) : null}
          </div>
        </main>
      </div>
    </div>
  );
}
