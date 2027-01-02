// BACK HEAD - Database - LocalStorage me save hoga
const DB = {
  get(k, def){ try{ return JSON.parse(localStorage.getItem(k)) ?? def }catch(e){ return def } },
  set(k, v){ localStorage.setItem(k, JSON.stringify(v)) },
  getNum(k, def){ return parseInt(localStorage.getItem(k) || def) },
  setNum(k, v){ localStorage.setItem(k, String(v)) },
  needPin(pin){ if(!pin || pin.length!=6){ alert('Pincode 6 Digit Dalo - Ye Zaroori Hai'); return false } return true },
  clearAll(){ if(!confirm('Pakka Sab Data ZERO karna hai? Testing wala sab delete ho jayega.')) return; ['allBills','customers','distributors','distStock','payments','allQR','giftWinners','employees'].forEach(k=>localStorage.removeItem(k)); localStorage.setItem('qrCounter','1001'); alert('Sab Data Clean - Ab Sab ZERO Hai'); location.reload() }
};