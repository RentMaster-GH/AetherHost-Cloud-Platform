import React, { useState, useEffect } from 'react';

export const PRISM_CURRENCIES: Array<[string, string]> = [
  ["SOUL", "SOUL (Sovereign Coin)"],
  ["GHS", "🇬🇭 GHS GH₵"], ["USD", "🇺🇸 USD $"], ["EUR", "🇪🇺 EUR €"], ["GBP", "🇬🇧 GBP £"],
  ["NGN", "🇳🇬 NGN ₦"], ["KES", "🇰🇪 KES KSh"], ["ZAR", "🇿🇦 ZAR R"], ["XOF", "🌍 XOF CFA"],
  ["XAF", "🌍 XAF FCFA"], ["UGX", "🇺🇬 UGX USh"], ["TZS", "🇹🇿 TZS TSh"], ["RWF", "🇷🇼 RWF RF"],
  ["ETB", "🇪🇹 ETB Br"], ["EGP", "🇪🇬 EGP E£"], ["MAD", "🇲🇦 MAD DH"], ["ZMW", "🇿🇲 ZMW ZK"],
  ["BWP", "🇧🇼 BWP P"], ["NAD", "🇳🇦 NAD N$"], ["MZN", "🇲🇿 MZN MT"], ["GMD", "🇬🇲 GMD D"],
  ["SLE", "🇸🇱 SLE Le"], ["LRD", "🇱🇷 LRD L$"], ["CAD", "🇨🇦 CAD C$"], ["AUD", "🇦🇺 AUD A$"],
  ["NZD", "🇳🇿 NZD NZ$"], ["CHF", "🇨🇭 CHF"], ["JPY", "🇯🇵 JPY ¥"], ["CNY", "🇨🇳 CNY ¥"],
  ["INR", "🇮🇳 INR ₹"], ["AED", "🇦🇪 AED"], ["SAR", "🇸🇦 SAR"], ["QAR", "🇶🇦 QAR"],
  ["SGD", "🇸🇬 SGD S$"], ["HKD", "🇭🇰 HKD HK$"], ["BRL", "🇧🇷 BRL R$"], ["MXN", "🇲🇽 MXN Mex$"],
  ["ETH", "🦊 ETH (Ethereum)"], ["USDT", "🦊 USDT (Tether ERC-20)"], ["USDC", "🦊 USDC (USD Coin)"],
  ["DAI", "🦊 DAI (Dai Stablecoin)"], ["WBTC", "🦊 WBTC (Wrapped Bitcoin)"], ["stETH", "🦊 stETH (Lido Staked ETH)"],
  ["POL", "🦊 POL (Polygon)"], ["BNB", "🦊 BNB (BNB Chain)"], ["ARB", "🦊 ARB (Arbitrum)"],
  ["OP", "🦊 OP (Optimism)"], ["LINK", "🦊 LINK (Chainlink)"], ["UNI", "🦊 UNI (Uniswap)"]
];

export const PrismCurrencySelector: React.FC<{ onChange?: (code: string) => void }> = ({ onChange }) => {
  const [selectedCur, setSelectedCur] = useState<string>(() => {
    try { return localStorage.getItem("sov_display_currency") || "SOUL"; } catch { return "SOUL"; }
  });
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const sync = (e: any) => {
      const code = e?.detail || localStorage.getItem("sov_display_currency") || "SOUL";
      setSelectedCur(code);
    };
    window.addEventListener("sov-currency-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("sov-currency-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const pick = (code: string) => {
    try { localStorage.setItem("sov_display_currency", code); } catch {}
    setSelectedCur(code);
    window.dispatchEvent(new CustomEvent("sov-currency-change", { detail: code }));
    if (onChange) onChange(code);
    setOpen(false);
  };

  return (
    <div className="relative inline-block">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        title="Display currency across Prism Store & all .soul apps (All currencies accepted)"
        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 text-sky-300 border border-sky-500/40 cursor-pointer whitespace-nowrap"
      >
        {selectedCur === "SOUL" ? (
          <>
            <svg viewBox="0 0 128 128" width="18" height="18" className="w-4 h-4 min-w-[16px] rounded-full bg-slate-50 border border-amber-400 p-0.5 shrink-0">
              <path d="M34 10 Q64 5 94 10 L90 42 Q64 38 38 42 Z" fill="#09090b"/>
              <path d="M18 43 Q64 35 110 43 Q114 49 104 54 Q64 46 24 54 Q14 49 18 43 Z" fill="#09090b"/>
              <path d="M33 49 Q64 45 95 49 L97 77 Q93 101 64 122 Q35 101 31 77 Z" fill="#4a3728" stroke="#09090b" strokeWidth="3"/>
              <path d="M39 61 Q50 54 59 60" fill="none" stroke="#09090b" strokeWidth="4" strokeLinecap="round"/>
              <path d="M89 61 Q78 54 69 60" fill="none" stroke="#09090b" strokeWidth="4" strokeLinecap="round"/>
              <path d="M40 69 Q50 63 59 69 Q50 73 40 69 Z" fill="#09090b"/>
              <path d="M88 69 Q78 63 69 69 Q78 73 88 69 Z" fill="#09090b"/>
              <path d="M61 62 L59 81 Q64 84 69 81 L67 62" fill="none" stroke="#09090b" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M42 85 Q53 95 64 89 Q75 95 86 85 Q81 98 64 94 Q47 98 42 85 Z" fill="#09090b"/>
              <path d="M51 97 Q64 103 77 97" fill="none" stroke="#09090b" strokeWidth="2.8" strokeLinecap="round"/>
              <path d="M59 101 L64 119 L69 101 Z" fill="#09090b"/>
            </svg>
            <span>SOUL (Sovereign Coin)</span>
          </>
        ) : (
          <span>{selectedCur}</span>
        )}
        <span className="text-[10px] opacity-75">▼</span>
      </button>
      {open && (
        <div className="absolute right-0 mt-1 w-60 max-h-72 overflow-y-auto rounded-xl bg-slate-900 border border-sky-400/50 shadow-2xl p-1 z-[9999] text-left">
          {PRISM_CURRENCIES.map(([code, label]) => (
            <button
              key={code}
              type="button"
              onClick={() => pick(code)}
              className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-2 cursor-pointer ${selectedCur === code ? "bg-sky-500/25 text-sky-100" : "text-slate-200 hover:bg-white/10"}`}
            >
              {label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
