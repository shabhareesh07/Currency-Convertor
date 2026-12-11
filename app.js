const API = "https://api.frankfurter.dev/v1";
const HISTORY_KEY = "cc-history";
const MAX_HISTORY = 8;

const $ = (id) => document.getElementById(id);
const amountEl = $("amount");
const resultEl = $("result");
const fromEl = $("from");
const toEl = $("to");
const rateEl = $("rate");
const errorEl = $("error");
const historyEl = $("history");

let debounceTimer;
let requestId = 0;

async function loadCurrencies() {
  const res = await fetch(`${API}/currencies`);
  if (!res.ok) throw new Error("Could not load currency list.");
  const data = await res.json();
  const codes = Object.keys(data).sort();

  for (const select of [fromEl, toEl]) {
    select.innerHTML = codes
      .map((c) => `<option value="${c}" title="${data[c]}">${c}</option>`)
      .join("");
  }
  fromEl.value = "USD";
  toEl.value = "INR";
}

function format(value, code) {
  try {
    return new Intl.NumberFormat(undefined, {
      style: "currency",
      currency: code,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    return `${value.toFixed(2)} ${code}`;
  }
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = !message;
}

async function convert(saveToHistory = false) {
  const amount = parseFloat(amountEl.value);
  const from = fromEl.value;
  const to = toEl.value;

  showError("");

  if (!Number.isFinite(amount) || amount < 0) {
    resultEl.value = "";
    rateEl.textContent = "";
    showError("Enter an amount of 0 or more.");
    return;
  }

  if (from === to) {
    resultEl.value = amount.toFixed(2);
    rateEl.textContent = `1 ${from} = 1 ${to}`;
    return;
  }

  const id = ++requestId;
  try {
    const res = await fetch(`${API}/latest?base=${from}&symbols=${to}`);
    if (!res.ok) throw new Error("Rate service is unavailable. Try again.");
    const data = await res.json();
    if (id !== requestId) return; // a newer request replaced this one

    const rate = data.rates[to];
    const converted = amount * rate;
    resultEl.value = converted.toLocaleString(undefined, { maximumFractionDigits: 2 });
    rateEl.textContent = `1 ${from} = ${rate.toFixed(4)} ${to} · rates for ${data.date}`;

    if (saveToHistory && amount > 0) {
      addHistory(`${format(amount, from)} → ${format(converted, to)}`);
    }
  } catch (err) {
    if (id !== requestId) return;
    resultEl.value = "";
    rateEl.textContent = "";
    showError(err.message || "Something went wrong. Check your connection.");
  }
}

/* ---------- history ---------- */

function readHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function writeHistory(list) {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
  } catch {
    /* storage unavailable: history just won't persist */
  }
}

function addHistory(text) {
  const list = readHistory().filter((item) => item.text !== text);
  list.unshift({ text, time: Date.now() });
  writeHistory(list.slice(0, MAX_HISTORY));
  renderHistory();
}

function renderHistory() {
  const list = readHistory();
  if (!list.length) {
    historyEl.innerHTML = '<li class="empty">Your conversions will appear here.</li>';
    return;
  }
  historyEl.innerHTML = list
    .map((item) => {
      const time = new Date(item.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      return `<li><span>${item.text}</span><span class="when">${time}</span></li>`;
    })
    .join("");
}

/* ---------- events ---------- */

amountEl.addEventListener("input", () => {
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(() => convert(true), 500);
});

for (const select of [fromEl, toEl]) {
  select.addEventListener("change", () => convert(true));
}

$("swap").addEventListener("click", (e) => {
  [fromEl.value, toEl.value] = [toEl.value, fromEl.value];
  e.currentTarget.classList.toggle("flip");
  convert(true);
});

$("clear").addEventListener("click", () => {
  writeHistory([]);
  renderHistory();
});

(async function init() {
  renderHistory();
  try {
    await loadCurrencies();
    await convert(false);
  } catch (err) {
    showError(err.message || "Could not start. Check your connection.");
  }
})();
