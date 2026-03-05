import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   KLO AI Marketing — Segment Builder
   ═══════════════════════════════════════════════════════════════ */

// ─── Icons ─────────────────────────────────────────────────────
const I=({d,s=18,w=2})=><svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">{d}</svg>;
const SparklesIcon=({size=18})=><I s={size} d={<path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z"/>}/>;
const PlusIcon=({size=18})=><I s={size} d={<><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></>}/>;
const CheckIcon=({size=16})=><I s={size} w={2.5} d={<polyline points="20 6 9 17 4 12"/>}/>;
const XIcon=({size=16})=><I s={size} w={2.5} d={<><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></>}/>;
const ChevDown=({size=16})=><I s={size} d={<polyline points="6 9 12 15 18 9"/>}/>;
const ChevRight=({size=16})=><I s={size} d={<polyline points="9 18 15 12 9 6"/>}/>;
const SearchIcon=({size=18})=><I s={size} d={<><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></>}/>;
const BellIcon=({size=18})=><I s={size} d={<><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></>}/>;
const GearIcon=({size=18})=><I s={size} d={<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 008.4 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 8.4a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></>}/>;
const UsersIcon=({size=16})=><I s={size} d={<><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></>}/>;
const RefreshIcon=({size=16})=><I s={size} d={<><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 11-2.12-9.36L23 10"/></>}/>;
const FilterIcon=({size=16})=><I s={size} d={<polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/>}/>;
const SendIcon=({size=16})=><I s={size} d={<><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></>}/>;
const TrendUpIcon=({size=16})=><I s={size} d={<><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></>}/>;
const TrendDownIcon=({size=16})=><I s={size} d={<><polyline points="23 18 13.5 8.5 8.5 13.5 1 6"/><polyline points="17 18 23 18 23 12"/></>}/>;
const AlertIcon=({size=16})=><I s={size} d={<><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>}/>;
const TargetIcon=({size=16})=><I s={size} d={<><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></>}/>;
const CopyIcon=({size=16})=><I s={size} d={<><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></>}/>;
const WandIcon=({size=16})=><I s={size} d={<><path d="M15 4V2"/><path d="M15 16v-2"/><path d="M8 9h2"/><path d="M20 9h2"/><path d="M17.8 11.8L19 13"/><path d="M15 9h0"/><path d="M17.8 6.2L19 5"/><path d="M11 6.2L9.7 5"/><path d="M11 11.8l-1.3 1.2"/><path d="m3 21 9-9"/><path d="M12.2 6.3l.8.8"/></>}/>;
const LayersIcon=({size=16})=><I s={size} d={<><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></>}/>;
const PieIcon=({size=16})=><I s={size} d={<><path d="M21.21 15.89A10 10 0 118 2.83"/><path d="M22 12A10 10 0 0012 2v10z"/></>}/>;
const ClockIcon=({size=16})=><I s={size} d={<><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>}/>;
const MapPinIcon=({size=16})=><I s={size} d={<><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></>}/>;
const UserIcon=({size=16})=><I s={size} d={<><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></>}/>;
const FuelIcon=({size=16})=><I s={size} d={<><rect x="3" y="3" width="12" height="18" rx="1"/><path d="M18 8h1a2 2 0 012 2v6a2 2 0 01-2 2h-1"/><path d="M7 3v3"/><path d="M11 3v3"/></>}/>;
const CoffeeIcon=({size=16})=><I s={size} d={<><path d="M18 8h1a4 4 0 010 8h-1"/><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></>}/>;
const ShoppingIcon=({size=16})=><I s={size} d={<><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></>}/>;
const BrainIcon=({size=16})=><I s={size} d={<><path d="M9.5 2A2.5 2.5 0 0112 4.5v15a2.5 2.5 0 01-4.96.44 2.5 2.5 0 01-2.96-3.08 3 3 0 01-.34-5.58 2.5 2.5 0 011.32-4.24 2.5 2.5 0 011.98-3A2.5 2.5 0 019.5 2z"/><path d="M14.5 2A2.5 2.5 0 0012 4.5v15a2.5 2.5 0 004.96.44 2.5 2.5 0 002.96-3.08 3 3 0 00.34-5.58 2.5 2.5 0 00-1.32-4.24 2.5 2.5 0 00-1.98-3A2.5 2.5 0 0014.5 2z"/></>}/>;

// ─── Filter catalog ─────────────────────────────────────────────
const FILTER_CATALOG = [
  { cat: "Поведінка", icon: <FuelIcon size={14}/>, items: [
    { id: "refuels_3m", label: "Заправок за 3 місяці", type: "number" },
    { id: "refuels_month", label: "Заправок у місяці", type: "number", monthPicker: true },
    { id: "avg_check", label: "Середній чек (грн)", type: "number" },
    { id: "last_visit", label: "Останній візит (днів тому)", type: "number" },
    { id: "fuel_type", label: "Тип пального", type: "enum", options: ["ДТ","А-95","А-95 Ventus","ГАЗ","А-92"] },
    { id: "market_purchase", label: "Покупки в маркеті", type: "bool" },
    { id: "coffee_purchase", label: "Покупки кави", type: "bool" },
  ]},
  { cat: "Демографія", icon: <UserIcon size={14}/>, items: [
    { id: "region", label: "Регіон / АЗК", type: "enum", options: ["Київ","Захід","Схід","Південь","Центр"] },
    { id: "age", label: "Вік", type: "number" },
    { id: "gender", label: "Стать", type: "enum", options: ["Чоловіча","Жіноча"] },
  ]},
  { cat: "AI-сигнали", icon: <BrainIcon size={14}/>, items: [
    { id: "churn_score", label: "Churn score", type: "percent", ai: true },
    { id: "response_prob", label: "Response probability", type: "percent", ai: true },
    { id: "discount_sens", label: "Discount sensitivity", type: "percent", ai: true },
  ]},
];
const ALL_FILTERS = FILTER_CATALOG.flatMap(c => c.items.map(i => ({...i, cat: c.cat})));
const OPS_NUM = [{ v: ">=", l: "≥" },{ v: "<=", l: "≤" },{ v: ">", l: ">" },{ v: "<", l: "<" },{ v: "=", l: "=" }];
const OPS_ENUM = [{ v: "=", l: "дорівнює" },{ v: "!=", l: "не дорівнює" }];
const OPS_BOOL = [{ v: "=", l: "дорівнює" }];

// ─── Mock audience calc ──────────────────────────────────────────
function calcAud(filters) {
  let base = 48000;
  filters.forEach(f => {
    if (f.field === "refuels_3m" && f.value) base = Math.min(base, 12000 - parseInt(f.value) * 1800);
    else if (f.field === "churn_score" && f.value) base = Math.min(base, 8000 - parseInt(f.value) * 60);
    else if (f.field === "refuels_month" && f.value === "0") base = Math.min(base, 4200);
    else if (f.field === "avg_check") base *= 0.6;
    else if (f.field === "last_visit") base *= 0.5;
    else if (f.field === "fuel_type") base *= 0.35;
    else if (f.field === "region") base *= 0.25;
    else if (f.field === "age") base *= 0.4;
    else if (f.field === "gender") base *= 0.55;
    else if (f.field === "response_prob") base *= 0.45;
    else if (f.field === "discount_sens") base *= 0.5;
    else if (f.field === "market_purchase") base *= 0.38;
    else if (f.field === "coffee_purchase") base *= 0.3;
    else base *= 0.7;
  });
  return Math.max(50, Math.round(base / 10) * 10);
}

// ─── CSS ─────────────────────────────────────────────────────────
const css = `
@import url('https://fonts.googleapis.com/css2?family=Onest:wght@300;400;500;600;700;800&display=swap');
:root{--y:#F5D800;--blk:#1A1A1A;--g9:#111827;--g8:#1F2937;--g7:#374151;--g6:#4B5563;--g5:#6B7280;--g4:#9CA3AF;--g3:#D1D5DB;--g2:#E5E7EB;--g1:#F3F4F6;--g0:#F9FAFB;--w:#FFF;--grn:#059669;--grn-bg:#ECFDF5;--blu:#2563EB;--red:#DC2626;--org:#EA580C;--org-bg:#FFFBEB;--ai:#7C3AED;--ai-l:#EDE9FE;--ai-grad:linear-gradient(135deg,#7C3AED,#2563EB);--r:10px;--r-sm:6px;--r-lg:14px;--sh:0 1px 3px rgba(0,0,0,.06),0 1px 2px rgba(0,0,0,.04);--sh-m:0 4px 6px -1px rgba(0,0,0,.07),0 2px 4px -2px rgba(0,0,0,.05)}
*{margin:0;padding:0;box-sizing:border-box}
body,#root{font-family:'Onest',-apple-system,sans-serif;background:var(--g0);color:var(--g8);-webkit-font-smoothing:antialiased;min-height:100vh}

.nav{background:var(--w);border-bottom:1px solid var(--g2);padding:0 32px;height:64px;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0;z-index:100}
.nav-l{display:flex;align-items:center;gap:8px}
.logo{background:var(--y);color:var(--blk);font-weight:700;font-size:18px;padding:6px 14px;border-radius:var(--r);letter-spacing:-.5px;margin-right:12px}
.logo-s{font-size:10px;color:var(--g5);font-weight:500;margin-top:2px;letter-spacing:.5px}
.ni{padding:8px 16px;font-size:14px;font-weight:500;color:var(--g6);border-radius:var(--r);cursor:pointer;display:flex;align-items:center;gap:6px;border:none;background:none;font-family:inherit;transition:.15s}
.ni:hover{background:var(--g1);color:var(--g8)}.ni.act{background:var(--blk);color:var(--w)}
.nav-r{display:flex;align-items:center;gap:4px}
.nib{width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:var(--r-sm);border:none;background:none;color:var(--g5);cursor:pointer;transition:.15s}
.nib:hover{background:var(--g1);color:var(--g8)}
.av{width:32px;height:32px;border-radius:50%;background:var(--y);display:flex;align-items:center;justify-content:center;font-weight:600;font-size:13px;color:var(--blk);margin-left:8px}

.page{padding:28px 32px 60px;max-width:1080px;margin:0 auto}
.bc{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--g5);margin-bottom:24px}
.bc a{color:var(--ai);text-decoration:none;font-weight:500;cursor:pointer}

.lay{display:grid;grid-template-columns:1fr 320px;gap:20px;align-items:start}

.card{background:var(--w);border:1px solid var(--g2);border-radius:var(--r-lg);overflow:hidden}
.ch{padding:20px 24px;border-bottom:1px solid var(--g1)}.ch h2{font-size:17px;font-weight:700;color:var(--g9);display:flex;align-items:center;gap:8px}.ch p{font-size:13px;color:var(--g5);margin-top:2px}
.cb{padding:20px 24px}
.cf{padding:16px 24px;display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--g1)}

.f{margin-bottom:18px}.f:last-child{margin-bottom:0}
.lb{font-size:13px;font-weight:600;color:var(--g7);margin-bottom:6px;display:flex;align-items:center;gap:6px}
.inp{width:100%;padding:10px 14px;font-size:14px;border:1.5px solid var(--g2);border-radius:var(--r);font-family:inherit;transition:.15s;background:var(--w);color:var(--g8)}
.inp:focus{outline:none;border-color:var(--blk);box-shadow:0 0 0 3px rgba(0,0,0,.06)}
.inp::placeholder{color:var(--g4)}
.sw{position:relative}.sel{appearance:none;width:100%;padding:10px 36px 10px 14px;font-size:13px;border:1.5px solid var(--g2);border-radius:var(--r);font-family:inherit;background:var(--w);color:var(--g8);cursor:pointer}.sel:focus{outline:none;border-color:var(--blk)}.sa{position:absolute;right:10px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--g4)}

.btn{padding:9px 18px;font-size:13px;font-weight:600;border-radius:var(--r);cursor:pointer;display:flex;align-items:center;gap:7px;transition:.2s;font-family:inherit;border:none;white-space:nowrap}
.btn-b{background:var(--blk);color:var(--w)}.btn-b:hover{background:#333}
.btn-g{background:var(--w);color:var(--g6);border:1px solid var(--g2)}.btn-g:hover{background:var(--g1)}
.btn-ai{background:var(--ai-grad);color:var(--w);position:relative;overflow:hidden}.btn-ai:hover{box-shadow:0 4px 15px rgba(124,58,237,.3);transform:translateY(-1px)}
.btn-ai::after{content:'';position:absolute;top:-50%;left:-50%;width:200%;height:200%;background:linear-gradient(45deg,transparent 30%,rgba(255,255,255,.12) 50%,transparent 70%);animation:sh 3s infinite}
@keyframes sh{0%{transform:translateX(-100%)}100%{transform:translateX(100%)}}
.btn-grn{background:var(--grn);color:var(--w)}.btn-grn:hover{background:#047857}
.btn-lnk{background:none;border:none;color:var(--g5);font-size:13px;font-weight:500;cursor:pointer;font-family:inherit;padding:8px 4px}.btn-lnk:hover{color:var(--g8)}

/* AI chat bar */
.ai-bar{display:flex;gap:8px;padding:16px;background:linear-gradient(135deg,#F5F3FF,#EEF2FF);border:1px solid #DDD6FE;border-radius:var(--r);margin-bottom:18px;align-items:center}
.ai-bar input{flex:1;border:none;background:transparent;font-size:14px;font-family:inherit;color:var(--g8);outline:none}
.ai-bar input::placeholder{color:var(--ai);opacity:.5}
.ai-bar-send{width:36px;height:36px;border-radius:50%;background:var(--ai-grad);border:none;color:white;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;transition:.2s}
.ai-bar-send:hover{transform:scale(1.08);box-shadow:0 3px 10px rgba(124,58,237,.3)}

/* Filter rows */
.fr{display:flex;gap:8px;align-items:center;padding:10px 14px;background:var(--g0);border-radius:var(--r);margin-bottom:8px;border:1px solid var(--g2);animation:fi .25s ease-out;position:relative}
.fr.ai-row{background:linear-gradient(135deg,#FAFAFF,#F5F3FF);border-color:#DDD6FE}
.fr .ai-badge{position:absolute;top:-8px;right:12px;font-size:10px;font-weight:700;color:var(--ai);background:var(--ai-l);padding:1px 8px;border-radius:10px;letter-spacing:.3px}
@keyframes fi{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
.fr .sel{padding:8px 30px 8px 10px;font-size:13px;border-color:var(--g2);background:var(--w)}
.fr .vinp{padding:8px 10px;font-size:13px;border:1.5px solid var(--g2);border-radius:var(--r);font-family:inherit;background:var(--w);color:var(--g8);width:90px}
.fr .vinp:focus{outline:none;border-color:var(--blk)}
.fr-x{width:28px;height:28px;display:flex;align-items:center;justify-content:center;border:none;background:none;color:var(--g4);cursor:pointer;border-radius:var(--r-sm);flex-shrink:0;transition:.15s}
.fr-x:hover{background:var(--red);background:rgba(220,38,38,.08);color:var(--red)}
.and-label{text-align:center;font-size:11px;font-weight:700;color:var(--g4);letter-spacing:.5px;margin:-4px 0 4px;text-transform:uppercase}

/* Add filter picker */
.afp{position:relative;display:inline-block}
.afm{position:absolute;top:100%;left:0;margin-top:6px;background:var(--w);border:1px solid var(--g2);border-radius:var(--r);box-shadow:0 10px 25px rgba(0,0,0,.1);width:300px;z-index:50;animation:fi .2s ease-out;overflow:hidden}
.afm-cat{padding:6px 14px;font-size:11px;font-weight:700;color:var(--g5);text-transform:uppercase;letter-spacing:.5px;background:var(--g0);display:flex;align-items:center;gap:6px}
.afm-it{padding:9px 14px;font-size:13px;color:var(--g8);cursor:pointer;display:flex;align-items:center;gap:8px;transition:.1s}
.afm-it:hover{background:var(--g1)}
.afm-it .ai-dot{width:6px;height:6px;border-radius:50%;background:var(--ai);flex-shrink:0}

/* Result counter */
.rc{display:flex;align-items:center;gap:12px;padding:16px 20px;background:linear-gradient(135deg,#ECFDF5,#F0FDF4);border:1px solid #BBF7D0;border-radius:var(--r);margin-top:12px}
.rc-n{font-size:28px;font-weight:800;color:var(--grn);letter-spacing:-.5px}
.rc-l{font-size:13px;color:var(--g6);line-height:1.3}
.rc-pct{margin-left:auto;font-size:12px;color:var(--g5);text-align:right}

/* Side panel */
.sp{position:sticky;top:84px}
.sp .card{margin-bottom:16px}
.sp .card .ch{padding:14px 18px}.sp .card .cb{padding:14px 18px}

/* AI insight card */
.ai-card{background:linear-gradient(135deg,#F5F3FF,#EEF2FF);border:1px solid #DDD6FE;border-radius:var(--r-lg);overflow:hidden;margin-bottom:16px}
.ai-card .ch{border-color:#DDD6FE;background:rgba(124,58,237,.04)}
.ai-card .cb{padding:14px 18px}

/* Insight rows */
.ir{display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--g1);font-size:13px}
.ir:last-child{border-bottom:none}
.ir-l{color:var(--g5);display:flex;align-items:center;gap:6px}
.ir-v{font-weight:700;color:var(--g8);display:flex;align-items:center;gap:4px}
.ir-v.grn{color:var(--grn)}.ir-v.red{color:var(--red)}.ir-v.org{color:var(--org)}

/* AI suggestion chips */
.sug{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.sug-chip{padding:6px 12px;font-size:12px;font-weight:500;border-radius:20px;cursor:pointer;border:1px solid #DDD6FE;background:rgba(124,58,237,.04);color:var(--ai);font-family:inherit;transition:.15s;display:flex;align-items:center;gap:5px}
.sug-chip:hover{background:var(--ai-l);border-color:var(--ai)}

/* Toast */
.toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);background:var(--g9);color:var(--w);padding:12px 24px;border-radius:var(--r);font-size:14px;font-weight:500;box-shadow:0 10px 15px -3px rgba(0,0,0,.08);z-index:300;animation:ti .3s ease-out;display:flex;align-items:center;gap:8px}
@keyframes ti{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}

/* Overlap bar */
.ovb{height:6px;background:var(--g2);border-radius:6px;overflow:hidden;margin-top:6px}
.ovb-fill{height:100%;border-radius:6px;transition:width .4s ease-out}

/* Loading dots */
.ad{display:flex;gap:4px;align-items:center}.ado{width:6px;height:6px;border-radius:50%;background:var(--ai);animation:dp 1.2s infinite ease-in-out}.ado:nth-child(2){animation-delay:.15s}.ado:nth-child(3){animation-delay:.3s}
@keyframes dp{0%,80%,100%{opacity:.2;transform:scale(.7)}40%{opacity:1;transform:scale(1)}}

/* AI hint */
.ai-hint{background:linear-gradient(135deg,#F5F3FF,#EEF2FF);border:1px solid #DDD6FE;border-radius:var(--r);padding:12px 14px;margin-top:12px;animation:fi .35s ease-out;display:flex;gap:10px;align-items:flex-start}
.ai-hint-i{flex-shrink:0;color:var(--ai);margin-top:1px}
.ai-hint-b{flex:1}.ai-hint-t{font-size:11px;font-weight:700;color:var(--ai);margin-bottom:3px;letter-spacing:.3px}
.ai-hint-txt{font-size:12.5px;color:var(--g6);line-height:1.5}
.ai-hint-a{display:flex;gap:6px;margin-top:8px}
.abtn{padding:5px 12px;font-size:11px;font-weight:600;border-radius:6px;cursor:pointer;border:none;font-family:inherit;transition:.15s}
.abtn-y{background:var(--ai);color:var(--w)}.abtn-n{background:rgba(124,58,237,.08);color:var(--ai)}
`;

export default function KLOSegmentBuilder() {
  const [name, setName] = useState("");
  const [filters, setFilters] = useState([]);
  const [showPicker, setShowPicker] = useState(false);
  const [toast, setToast] = useState(null);
  const [aiPrompt, setAiPrompt] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiInsight, setAiInsight] = useState(null);
  const [aiNameSuggested, setAiNameSuggested] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const pickerRef = useRef(null);

  const st = m => { setToast(m); setTimeout(() => setToast(null), 3000); };

  const audSize = filters.length > 0 ? calcAud(filters) : 0;
  const audPct = filters.length > 0 ? ((audSize / 48000) * 100).toFixed(1) : 0;

  // Close picker on outside click
  useEffect(() => {
    const h = e => { if (pickerRef.current && !pickerRef.current.contains(e.target)) setShowPicker(false); };
    document.addEventListener("mousedown", h);
    return () => document.removeEventListener("mousedown", h);
  }, []);

  // Auto-suggest AI insights when 2+ filters
  useEffect(() => {
    if (filters.length >= 2 && !aiInsight) {
      const t = setTimeout(() => {
        setAiInsight({
          avgCheck: "782 ₴",
          avgLiters: "34.2 л",
          churnRisk: "Високий",
          topFuel: "ДТ (62%)",
          trend: "down",
          trendText: "-12% візитів за місяць",
          suggestion: "Додайте фільтр «Покупки кави = Так» — цей підсегмент має +38% вищу відгукуваність на промо."
        });
      }, 800);
      return () => clearTimeout(t);
    }
  }, [filters.length]);

  // Auto-suggest name after filters
  useEffect(() => {
    if (filters.length >= 2 && !name && !aiNameSuggested) {
      const t = setTimeout(() => {
        setAiNameSuggested(true);
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [filters.length, name]);

  function addFilter(filterId) {
    const def = ALL_FILTERS.find(f => f.id === filterId);
    if (!def) return;
    const op = def.type === "bool" ? "=" : def.type === "enum" ? "=" : ">=";
    const val = def.type === "bool" ? "Так" : def.type === "enum" ? (def.options?.[0] || "") : "";
    setFilters([...filters, { field: filterId, op, value: val }]);
    setShowPicker(false);
  }

  function updateFilter(i, key, val) {
    const n = [...filters]; n[i] = { ...n[i], [key]: val }; setFilters(n);
  }

  function removeFilter(i) {
    setFilters(filters.filter((_, j) => j !== i));
    if (filters.length <= 2) setAiInsight(null);
  }

  function handleAiPrompt() {
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setTimeout(() => {
      setFilters([
        { field: "refuels_3m", op: ">=", value: "3" },
        { field: "refuels_month", op: "=", value: "0" },
        { field: "churn_score", op: ">", value: "70%" },
      ]);
      setAiLoading(false);
      setAiPrompt("");
      setAiSuggestion("AI створив 3 фільтри на основі вашого запиту. Ви можете редагувати або додати ще.");
      setTimeout(() => setAiSuggestion(null), 5000);
    }, 2000);
  }

  function applyAiName() {
    const parts = [];
    filters.forEach(f => {
      const def = ALL_FILTERS.find(x => x.id === f.field);
      if (!def) return;
      if (f.field === "refuels_3m") parts.push(`${f.value}+ заправок Q4`);
      else if (f.field === "refuels_month") parts.push(`${f.value} у січні`);
      else if (f.field === "churn_score") parts.push(`Churn ${f.op}${f.value}`);
      else parts.push(`${def.label} ${f.op} ${f.value}`);
    });
    setName(parts.join(", ") || "Новий сегмент");
    setAiNameSuggested(false);
    st("Назву згенеровано AI");
  }

  function addAiSuggestedFilter() {
    addFilter("coffee_purchase");
    if(aiInsight) setAiInsight({...aiInsight, suggestion: null});
    st("Фільтр додано");
  }

  function getFilterDef(fieldId) {
    return ALL_FILTERS.find(f => f.id === fieldId);
  }

  function getOps(fieldId) {
    const def = getFilterDef(fieldId);
    if (!def) return OPS_NUM;
    if (def.type === "enum" || def.type === "bool") return OPS_ENUM;
    return OPS_NUM;
  }

  return (
    <>
      <style>{css}</style>
      <div style={{ minHeight: "100vh", background: "var(--g0)" }}>
        {/* NAV */}
        <nav className="nav">
          <div className="nav-l">
            <div style={{ textAlign: 'center' }}><div className="logo">KLO</div><div className="logo-s">AI Marketing</div></div>
            <button className="ni">Головна</button>
            <button className="ni">Експерименти</button>
            <button className="ni act">+ Сегменти</button>
            <button className="ni">Аналітика</button>
          </div>
          <div className="nav-r">
            <button className="nib"><SearchIcon /></button>
            <button className="nib"><BellIcon /></button>
            <button className="nib"><GearIcon /></button>
            <div className="av">БА</div>
          </div>
        </nav>

        <main className="page">
          <div className="bc"><a>Сегменти</a><span>›</span><span style={{ color: 'var(--g8)', fontWeight: 600 }}>Новий сегмент</span></div>

          <div className="lay">
            {/* ═══ LEFT COLUMN — Builder ═══ */}
            <div>
              <div className="card">
                <div className="ch"><h2><FilterIcon size={18} /> Створити сегмент</h2></div>
                <div className="cb">

                  {/* AI prompt bar */}
                  <div className="ai-bar">
                    <SparklesIcon size={18} />
                    <input
                      placeholder="Опишіть аудиторію простою мовою..."
                      value={aiPrompt}
                      onChange={e => setAiPrompt(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && handleAiPrompt()}
                    />
                    {aiLoading
                      ? <div className="ad"><div className="ado" /><div className="ado" /><div className="ado" /></div>
                      : <button className="ai-bar-send" onClick={handleAiPrompt}><SendIcon size={14} /></button>
                    }
                  </div>

                  {aiSuggestion && (
                    <div className="ai-hint" style={{ marginTop: -6, marginBottom: 14 }}>
                      <div className="ai-hint-i"><SparklesIcon size={14} /></div>
                      <div className="ai-hint-b">
                        <div className="ai-hint-t">AI</div>
                        <div className="ai-hint-txt">{aiSuggestion}</div>
                      </div>
                    </div>
                  )}

                  {/* Name field */}
                  <div className="f">
                    <div className="lb">
                      Назва
                      {aiNameSuggested && filters.length >= 2 && !name && (
                        <button className="btn-ai" style={{ padding: '3px 10px', fontSize: 11, fontWeight: 600, borderRadius: 6, marginLeft: 'auto' }} onClick={applyAiName}>
                          <WandIcon size={12} /> Згенерувати
                        </button>
                      )}
                    </div>
                    <input className="inp" placeholder="Наприклад: Churn >70%, без візитів у січні" value={name} onChange={e => setName(e.target.value)} />
                  </div>

                  {/* Filters */}
                  <div className="f">
                    <div className="lb"><FilterIcon size={14} /> Фільтри</div>

                    {filters.map((f, i) => {
                      const def = getFilterDef(f.field);
                      const ops = getOps(f.field);
                      const isAi = def?.ai;
                      return (
                        <div key={i}>
                          {i > 0 && <div className="and-label">AND</div>}
                          <div className={`fr ${isAi ? 'ai-row' : ''}`}>
                            {isAi && <div className="ai-badge">AI</div>}
                            {/* Field selector */}
                            <div className="sw" style={{ flex: 1 }}>
                              <select className="sel" value={f.field} onChange={e => {
                                const newDef = getFilterDef(e.target.value);
                                const newOp = newDef?.type === "enum" || newDef?.type === "bool" ? "=" : ">=";
                                updateFilter(i, "field", e.target.value);
                                updateFilter(i, "op", newOp);
                              }}>
                                {FILTER_CATALOG.map(cat => (
                                  <optgroup key={cat.cat} label={cat.cat}>
                                    {cat.items.map(it => <option key={it.id} value={it.id}>{it.label}</option>)}
                                  </optgroup>
                                ))}
                              </select>
                              <div className="sa"><ChevDown size={14} /></div>
                            </div>
                            {/* Operator */}
                            <div className="sw" style={{ width: 90 }}>
                              <select className="sel" value={f.op} onChange={e => updateFilter(i, "op", e.target.value)}>
                                {ops.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
                              </select>
                              <div className="sa"><ChevDown size={14} /></div>
                            </div>
                            {/* Value */}
                            {def?.type === "enum" ? (
                              <div className="sw" style={{ width: 120 }}>
                                <select className="sel" value={f.value} onChange={e => updateFilter(i, "value", e.target.value)}>
                                  {def.options?.map(o => <option key={o} value={o}>{o}</option>)}
                                </select>
                                <div className="sa"><ChevDown size={14} /></div>
                              </div>
                            ) : def?.type === "bool" ? (
                              <div className="sw" style={{ width: 90 }}>
                                <select className="sel" value={f.value} onChange={e => updateFilter(i, "value", e.target.value)}>
                                  <option value="Так">Так</option>
                                  <option value="Ні">Ні</option>
                                </select>
                                <div className="sa"><ChevDown size={14} /></div>
                              </div>
                            ) : (
                              <input className="vinp" value={f.value} onChange={e => updateFilter(i, "value", e.target.value)} placeholder="Значення" />
                            )}
                            <button className="fr-x" onClick={() => removeFilter(i)}><XIcon size={14} /></button>
                          </div>
                        </div>
                      );
                    })}

                    {/* Add filter button */}
                    <div className="afp" ref={pickerRef}>
                      <button className="btn btn-b" style={{ marginTop: 6 }} onClick={() => setShowPicker(!showPicker)}>
                        <PlusIcon size={14} /> Додати фільтр
                      </button>
                      {showPicker && (
                        <div className="afm">
                          {FILTER_CATALOG.map(cat => (
                            <div key={cat.cat}>
                              <div className="afm-cat">{cat.icon} {cat.cat}</div>
                              {cat.items.map(it => {
                                const already = filters.some(f => f.field === it.id);
                                return (
                                  <div key={it.id} className="afm-it" style={{ opacity: already ? 0.4 : 1, pointerEvents: already ? 'none' : 'auto' }} onClick={() => addFilter(it.id)}>
                                    {it.ai && <div className="ai-dot" />}
                                    {it.label}
                                    {already && <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--g4)' }}>додано</span>}
                                  </div>
                                );
                              })}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Result counter */}
                    {filters.length > 0 && (
                      <div className="rc">
                        <UsersIcon size={24} />
                        <div>
                          <div className="rc-n">~{audSize.toLocaleString()}</div>
                          <div className="rc-l">клієнтів у сегменті</div>
                        </div>
                        <div className="rc-pct">
                          <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--g8)' }}>{audPct}%</div>
                          <div>від загальної бази</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer actions */}
                <div className="cf">
                  <button className="btn-lnk">Скасувати</button>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <button className="btn btn-g" onClick={() => st("Збережено як чернетку")}>Зберегти як чернетку</button>
                    <button className="btn btn-grn" onClick={() => st("Збережено! Перенаправлення до створення експерименту...")}>Зберегти і створити експеримент <ChevRight size={14} /></button>
                  </div>
                </div>
              </div>
            </div>

            {/* ═══ RIGHT COLUMN — AI Insights ═══ */}
            <div className="sp">
              {/* AI Insights card */}
              {aiInsight && (
                <div className="ai-card">
                  <div className="ch">
                    <h2 style={{ fontSize: 14 }}><SparklesIcon size={15} /> AI-аналіз сегменту</h2>
                  </div>
                  <div className="cb">
                    <div className="ir">
                      <span className="ir-l"><ShoppingIcon size={13} /> Сер. чек</span>
                      <span className="ir-v">{aiInsight.avgCheck}</span>
                    </div>
                    <div className="ir">
                      <span className="ir-l"><FuelIcon size={13} /> Сер. літрів</span>
                      <span className="ir-v">{aiInsight.avgLiters}</span>
                    </div>
                    <div className="ir">
                      <span className="ir-l"><AlertIcon size={13} /> Ризик відтоку</span>
                      <span className="ir-v red">{aiInsight.churnRisk}</span>
                    </div>
                    <div className="ir">
                      <span className="ir-l"><FuelIcon size={13} /> Топ пальне</span>
                      <span className="ir-v">{aiInsight.topFuel}</span>
                    </div>
                    <div className="ir">
                      <span className="ir-l"><TrendDownIcon size={13} /> Тренд</span>
                      <span className="ir-v red">{aiInsight.trendText}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* AI suggestion */}
              {aiInsight?.suggestion && (
                <div className="ai-card">
                  <div className="cb" style={{ padding: '14px 18px' }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
                      <SparklesIcon size={15} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--ai)', marginBottom: 4 }}>РЕКОМЕНДАЦІЯ</div>
                        <div style={{ fontSize: 12.5, color: 'var(--g6)', lineHeight: 1.5 }}>{aiInsight.suggestion}</div>
                        <div style={{ display: 'flex', gap: 6, marginTop: 10 }}>
                          <button className="abtn abtn-y" onClick={addAiSuggestedFilter}><PlusIcon size={11} /> Додати фільтр</button>
                          <button className="abtn abtn-n" onClick={() => setAiInsight({...aiInsight, suggestion: null})}>Пропустити</button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Overlap with existing segments */}
              {filters.length >= 2 && (
                <div className="card">
                  <div className="ch" style={{ padding: '14px 18px' }}>
                    <h2 style={{ fontSize: 14 }}><LayersIcon size={15} /> Перетин з існуючими</h2>
                  </div>
                  <div className="cb" style={{ padding: '14px 18px' }}>
                    {[
                      { name: "Churn-ризик >60%", pct: 72, color: "var(--org)" },
                      { name: "Дизель лоялісти", pct: 34, color: "var(--blu)" },
                      { name: "Кавомани", pct: 8, color: "var(--grn)" },
                    ].map((seg, i) => (
                      <div key={i} style={{ marginBottom: i < 2 ? 12 : 0 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12 }}>
                          <span style={{ color: 'var(--g6)' }}>{seg.name}</span>
                          <span style={{ fontWeight: 700, color: seg.pct > 50 ? 'var(--org)' : 'var(--g8)' }}>{seg.pct}%</span>
                        </div>
                        <div className="ovb"><div className="ovb-fill" style={{ width: seg.pct + '%', background: seg.color }} /></div>
                      </div>
                    ))}
                    {72 > 50 && (
                      <div style={{ marginTop: 12, padding: '8px 12px', background: 'var(--org-bg)', borderRadius: 'var(--r-sm)', fontSize: 11, color: 'var(--org)', display: 'flex', gap: 6, alignItems: 'flex-start' }}>
                        <AlertIcon size={13} />
                        <span>Високий перетин (72%) з «Churn-ризик &gt;60%». Можливо, цей сегмент вже покритий.</span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Quick templates */}
              {filters.length === 0 && (
                <div className="card">
                  <div className="ch" style={{ padding: '14px 18px' }}>
                    <h2 style={{ fontSize: 14 }}><TargetIcon size={15} /> Швидкі шаблони</h2>
                  </div>
                  <div className="cb" style={{ padding: '14px 18px' }}>
                    <div className="sug">
                      {[
                        { label: "Ризик відтоку", filters: [{ field: "churn_score", op: ">", value: "70%" }, { field: "last_visit", op: ">", value: "30" }] },
                        { label: "VIP клієнти", filters: [{ field: "avg_check", op: ">=", value: "1200" }, { field: "refuels_3m", op: ">=", value: "8" }] },
                        { label: "Кавомани", filters: [{ field: "coffee_purchase", op: "=", value: "Так" }, { field: "refuels_3m", op: ">=", value: "3" }] },
                        { label: "Нові клієнти", filters: [{ field: "refuels_3m", op: "<=", value: "2" }, { field: "last_visit", op: "<=", value: "14" }] },
                        { label: "Дизель лоялісти", filters: [{ field: "fuel_type", op: "=", value: "ДТ" }, { field: "refuels_3m", op: ">=", value: "5" }] },
                      ].map((tpl, i) => (
                        <button key={i} className="sug-chip" onClick={() => { setFilters(tpl.filters); st("Шаблон «" + tpl.label + "» застосовано"); }}>
                          <TargetIcon size={11} /> {tpl.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </main>
      </div>
      {toast && <div className="toast"><span style={{ color: 'var(--grn)' }}><CheckIcon size={16} /></span>{toast}</div>}
    </>
  );
}
