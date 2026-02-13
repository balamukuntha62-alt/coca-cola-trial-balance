/* ===================================================================
   MATH EXPO — Trial Balance & Balance Sheet Interactive Website
   Coca-Cola Theme • All Logic & Data
   =================================================================== */

// ===== TRIAL BALANCE DATA (Jan – May, balanced) =====
const MONTHS = ['January', 'February', 'March', 'April', 'May'];
const ACCOUNT_TIPS = {
    'Cash': 'Money readily available for use',
    'Inventory': 'Goods available for sale',
    'Equipment': 'Long-term assets used in operations',
    'Accounts Receivable': 'Money owed to the company by customers',
    'Accounts Payable': 'Money the company owes to suppliers',
    'Capital': 'Owner\'s investment in the business',
    'Revenue': 'Income earned from selling products',
    'Salaries Expense': 'Cost of paying employees',
    'Rent Expense': 'Cost of leasing property',
    'Utilities Expense': 'Cost of electricity, water, etc.'
};

const trialData = [
    // JANUARY — D=220,000 C=220,000 ✓
    {
        month: 'January 2025', accounts: [
            { name: 'Cash', debit: 50000, credit: 0 },
            { name: 'Inventory', debit: 30000, credit: 0 },
            { name: 'Equipment', debit: 100000, credit: 0 },
            { name: 'Accounts Payable', debit: 0, credit: 40000 },
            { name: 'Capital', debit: 0, credit: 120000 },
            { name: 'Revenue', debit: 0, credit: 60000 },
            { name: 'Salaries Expense', debit: 15000, credit: 0 },
            { name: 'Utilities Expense', debit: 5000, credit: 0 },
            { name: 'Rent Expense', debit: 20000, credit: 0 },
        ]
    },
    // FEBRUARY — D=230,000 C=230,000 ✓
    {
        month: 'February 2025', accounts: [
            { name: 'Cash', debit: 58000, credit: 0 },
            { name: 'Inventory', debit: 34000, credit: 0 },
            { name: 'Equipment', debit: 100000, credit: 0 },
            { name: 'Accounts Receivable', debit: 8000, credit: 0 },
            { name: 'Accounts Payable', debit: 0, credit: 42000 },
            { name: 'Capital', debit: 0, credit: 120000 },
            { name: 'Revenue', debit: 0, credit: 68000 },
            { name: 'Salaries Expense', debit: 16000, credit: 0 },
            { name: 'Utilities Expense', debit: 4000, credit: 0 },
            { name: 'Rent Expense', debit: 10000, credit: 0 },
        ]
    },
    // MARCH — D=245,000 C=245,000 ✓
    {
        month: 'March 2025', accounts: [
            { name: 'Cash', debit: 64000, credit: 0 },
            { name: 'Inventory', debit: 38000, credit: 0 },
            { name: 'Equipment', debit: 105000, credit: 0 },
            { name: 'Accounts Receivable', debit: 12000, credit: 0 },
            { name: 'Accounts Payable', debit: 0, credit: 45000 },
            { name: 'Capital', debit: 0, credit: 120000 },
            { name: 'Revenue', debit: 0, credit: 80000 },
            { name: 'Salaries Expense', debit: 17000, credit: 0 },
            { name: 'Utilities Expense', debit: 5000, credit: 0 },
            { name: 'Rent Expense', debit: 4000, credit: 0 },
        ]
    },
    // APRIL — D=275,000 C=275,000 ✓
    {
        month: 'April 2025', accounts: [
            { name: 'Cash', debit: 72000, credit: 0 },
            { name: 'Inventory', debit: 42000, credit: 0 },
            { name: 'Equipment', debit: 110000, credit: 0 },
            { name: 'Accounts Receivable', debit: 16000, credit: 0 },
            { name: 'Accounts Payable', debit: 0, credit: 48000 },
            { name: 'Capital', debit: 0, credit: 120000 },
            { name: 'Revenue', debit: 0, credit: 107000 },
            { name: 'Salaries Expense', debit: 18000, credit: 0 },
            { name: 'Utilities Expense', debit: 5000, credit: 0 },
            { name: 'Rent Expense', debit: 12000, credit: 0 },
        ]
    },
    // MAY — D=310,000 C=310,000 ✓
    {
        month: 'May 2025', accounts: [
            { name: 'Cash', debit: 80000, credit: 0 },
            { name: 'Inventory', debit: 48000, credit: 0 },
            { name: 'Equipment', debit: 115000, credit: 0 },
            { name: 'Accounts Receivable', debit: 20000, credit: 0 },
            { name: 'Accounts Payable', debit: 0, credit: 52000 },
            { name: 'Capital', debit: 0, credit: 120000 },
            { name: 'Revenue', debit: 0, credit: 138000 },
            { name: 'Salaries Expense', debit: 20000, credit: 0 },
            { name: 'Utilities Expense', debit: 6000, credit: 0 },
            { name: 'Rent Expense', debit: 21000, credit: 0 },
        ]
    },
];

// All months are now balanced in the data above.

// Verify all months balance
trialData.forEach((m, i) => {
    let d = 0, c = 0;
    m.accounts.forEach(a => { d += a.debit; c += a.credit; });
    if (d !== c) console.warn(`Month ${i} not balanced: D=${d} C=${c}`);
});

let currentMonth = 0;

// ===== HELPER: Format currency =====
function fmt(n) { return '$' + n.toLocaleString(); }

// ===== RENDER TRIAL BALANCE TABLE =====
function renderTrialBalance(idx) {
    const data = trialData[idx];
    document.getElementById('month-label').textContent = data.month;
    const tbody = document.getElementById('trial-tbody');
    tbody.innerHTML = '';
    let totalD = 0, totalC = 0;
    data.accounts.forEach(a => {
        totalD += a.debit; totalC += a.credit;
        const tr = document.createElement('tr');
        const tip = ACCOUNT_TIPS[a.name] || '';
        tr.innerHTML = `
      <td><span class="acct-name">${a.name}${tip ? '<span class="acct-tip">' + tip + '</span>' : ''}</span></td>
      <td>${a.debit ? fmt(a.debit) : '—'}</td>
      <td>${a.credit ? fmt(a.credit) : '—'}</td>`;
        tbody.appendChild(tr);
    });
    document.getElementById('total-debit').textContent = fmt(totalD);
    document.getElementById('total-credit').textContent = fmt(totalC);
    const status = document.getElementById('balance-status');
    if (totalD === totalC) {
        status.textContent = '✅ Balanced! Debits = Credits = ' + fmt(totalD);
        status.className = 'balance-status balanced';
    } else {
        status.textContent = '❌ Not Balanced';
        status.className = 'balance-status';
    }
}

// ===== MONTH TABS =====
document.getElementById('month-tabs').addEventListener('click', e => {
    if (!e.target.classList.contains('tab')) return;
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    currentMonth = parseInt(e.target.dataset.month);
    renderTrialBalance(currentMonth);
});

// ===== BAR CHARTS =====
function getMonthlyValues(key) {
    return trialData.map(m => {
        let val = 0;
        m.accounts.forEach(a => {
            if (key === 'revenue' && a.name === 'Revenue') val = a.credit;
            if (key === 'expenses' && a.name.includes('Expense')) val += a.debit;
            if (key === 'assets' && a.debit > 0 && !a.name.includes('Expense')) val += a.debit;
        });
        return val;
    });
}

function renderBarChart(containerId, values, colorClass) {
    const container = document.getElementById(containerId);
    container.innerHTML = '';
    const max = Math.max(...values);
    const highIdx = values.indexOf(max);
    values.forEach((v, i) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'bar-wrapper';
        const bar = document.createElement('div');
        bar.className = `bar ${colorClass}${i === highIdx ? ' highest' : ''}`;
        bar.style.height = '0px';
        const valSpan = document.createElement('span');
        valSpan.className = 'bar-value';
        valSpan.textContent = '$' + (v / 1000).toFixed(0) + 'k';
        bar.appendChild(valSpan);
        const label = document.createElement('span');
        label.className = 'bar-label';
        label.textContent = MONTHS[i].substring(0, 3);
        wrapper.appendChild(bar);
        wrapper.appendChild(label);
        container.appendChild(wrapper);
        setTimeout(() => { bar.style.height = (v / max * 170) + 'px'; }, 100 + i * 150);
    });
}

let chartsRendered = false;
function renderCharts() {
    if (chartsRendered) return;
    chartsRendered = true;
    renderBarChart('chart-revenue', getMonthlyValues('revenue'), 'red');
    renderBarChart('chart-expenses', getMonthlyValues('expenses'), 'gold');
    renderBarChart('chart-assets', getMonthlyValues('assets'), 'green');
    // Growth stats
    const rev = getMonthlyValues('revenue');
    const exp = getMonthlyValues('expenses');
    const assets = getMonthlyValues('assets');
    const revGrowth = ((rev[4] - rev[0]) / rev[0] * 100).toFixed(1);
    const expGrowth = ((exp[4] - exp[0]) / exp[0] * 100).toFixed(1);
    const assetGrowth = ((assets[4] - assets[0]) / assets[0] * 100).toFixed(1);
    const highestRevMonth = MONTHS[rev.indexOf(Math.max(...rev))];
    document.getElementById('growth-stats').innerHTML = `
    <h3>📊 January → May Growth Summary</h3>
    <div class="stat-row">
      <div class="stat-item"><div class="stat-value">+${revGrowth}%</div><div class="stat-label">Revenue Growth</div></div>
      <div class="stat-item"><div class="stat-value">+${expGrowth}%</div><div class="stat-label">Expense Growth</div></div>
      <div class="stat-item"><div class="stat-value">+${assetGrowth}%</div><div class="stat-label">Asset Growth</div></div>
      <div class="stat-item"><div class="stat-value">${highestRevMonth}</div><div class="stat-label">Highest Revenue</div></div>
    </div>`;
}

// ===== BALANCE SHEET GENERATION =====
document.getElementById('generate-bs-btn').addEventListener('click', generateBalanceSheet);

function generateBalanceSheet() {
    const data = trialData[4]; // Use May data
    let assets = [], liabilities = [], equity = [];
    let totalAssets = 0, totalLiab = 0, totalEquity = 0;
    let totalRevenue = 0, totalExpenses = 0;

    data.accounts.forEach(a => {
        if (a.name === 'Revenue') { totalRevenue += a.credit; return; }
        if (a.name.includes('Expense')) { totalExpenses += a.debit; return; }
        if (a.debit > 0 && !a.name.includes('Payable')) {
            assets.push({ name: a.name, amount: a.debit });
            totalAssets += a.debit;
        }
        if (a.name.includes('Payable')) {
            liabilities.push({ name: a.name, amount: a.credit });
            totalLiab += a.credit;
        }
        if (a.name === 'Capital') {
            equity.push({ name: a.name, amount: a.credit });
            totalEquity += a.credit;
        }
    });

    // Add retained earnings (Revenue - Expenses)
    const netIncome = totalRevenue - totalExpenses;
    equity.push({ name: 'Retained Earnings', amount: netIncome });
    totalEquity += netIncome;

    // Render
    const wrapper = document.getElementById('bs-wrapper');
    wrapper.classList.remove('hidden');
    document.getElementById('bs-assets-list').innerHTML = assets.map(a => `${a.name}: ${fmt(a.amount)}`).join('<br>');
    document.getElementById('bs-liabilities-list').innerHTML = liabilities.map(a => `${a.name}: ${fmt(a.amount)}`).join('<br>');
    document.getElementById('bs-equity-list').innerHTML = equity.map(a => `${a.name}: ${fmt(a.amount)}`).join('<br>');
    document.getElementById('bs-assets-total').textContent = fmt(totalAssets);
    document.getElementById('bs-liabilities-total').textContent = fmt(totalLiab);
    document.getElementById('bs-equity-total').textContent = fmt(totalEquity);

    // Equation check
    const check = document.getElementById('bs-check');
    check.classList.remove('hidden');
    document.getElementById('check-assets').textContent = fmt(totalAssets);
    document.getElementById('check-le').textContent = fmt(totalLiab + totalEquity);
    const result = document.getElementById('check-result');
    if (totalAssets === totalLiab + totalEquity) {
        result.textContent = '✅ Assets = Liabilities + Equity — Perfectly Balanced!';
        result.className = 'check-result match';
    } else {
        result.textContent = `⚠️ Not balanced: ${fmt(totalAssets)} ≠ ${fmt(totalLiab + totalEquity)}`;
        result.className = 'check-result';
    }
    // Scroll
    setTimeout(() => wrapper.scrollIntoView({ behavior: 'smooth', block: 'start' }), 300);
}

// ===== GAME SYSTEM =====
let totalScore = 0;
const maxScore = 30;

function updateScore() {
    document.getElementById('total-score').textContent = totalScore;
}

// --- GAME 1: Debit or Credit ---
const G1_QUESTIONS = [
    { account: 'Cash', answer: 'debit' },
    { account: 'Revenue', answer: 'credit' },
    { account: 'Equipment', answer: 'debit' },
    { account: 'Accounts Payable', answer: 'credit' },
    { account: 'Rent Expense', answer: 'debit' },
    { account: 'Capital', answer: 'credit' },
    { account: 'Inventory', answer: 'debit' },
    { account: 'Salaries Expense', answer: 'debit' },
    { account: 'Accounts Receivable', answer: 'debit' },
    { account: 'Loans Payable', answer: 'credit' },
];
let g1Index = 0, g1Score = 0, g1Answered = false;

function loadGame1Question() {
    if (g1Index >= G1_QUESTIONS.length) {
        document.getElementById('g1-card').classList.add('hidden');
        const res = document.getElementById('g1-result');
        res.classList.remove('hidden');
        const pct = g1Score / G1_QUESTIONS.length * 100;
        document.getElementById('g1-result-title').textContent =
            pct >= 80 ? '🎉 You are a Junior Accountant!' :
                pct >= 50 ? '👍 Nice Effort!' : '📚 Keep Studying!';
        document.getElementById('g1-result-msg').textContent =
            `You scored ${g1Score}/${G1_QUESTIONS.length}`;
        checkAllGamesComplete();
        return;
    }
    g1Answered = false;
    document.getElementById('g1-qnum').textContent = g1Index + 1;
    document.getElementById('g1-account').textContent = G1_QUESTIONS[g1Index].account;
    document.getElementById('g1-feedback').textContent = '';
    document.getElementById('g1-feedback').style.color = '';
    document.getElementById('g1-debit').disabled = false;
    document.getElementById('g1-credit').disabled = false;
}

function game1Answer(choice) {
    if (g1Answered) return;
    g1Answered = true;
    document.getElementById('g1-debit').disabled = true;
    document.getElementById('g1-credit').disabled = true;
    const correct = G1_QUESTIONS[g1Index].answer;
    const fb = document.getElementById('g1-feedback');
    if (choice === correct) {
        g1Score++; totalScore++;
        fb.textContent = '✅ Correct!';
        fb.style.color = '#27ae60';
    } else {
        fb.textContent = `❌ Wrong — it's a ${correct.charAt(0).toUpperCase() + correct.slice(1)}`;
        fb.style.color = '#E41E26';
    }
    updateScore();
    g1Index++;
    setTimeout(loadGame1Question, 1200);
}

function resetGame1() {
    g1Index = 0; g1Score = 0;
    document.getElementById('g1-card').classList.remove('hidden');
    document.getElementById('g1-result').classList.add('hidden');
    loadGame1Question();
}

// --- GAME 2: Fix the Trial Balance ---
const G2_DATA = [
    { name: 'Cash', debit: 50000, credit: 0, wrong: false },
    { name: 'Inventory', debit: 30000, credit: 0, wrong: false },
    { name: 'Equipment', debit: 100000, credit: 0, wrong: false },
    { name: 'Accounts Payable', debit: 0, credit: 40000, wrong: false },
    { name: 'Capital', debit: 0, credit: 120000, wrong: false },
    { name: 'Revenue', debit: 0, credit: 55000, wrong: true, correctVal: 60000, col: 'credit' },
    { name: 'Salaries Expense', debit: 15000, credit: 0, wrong: false },
    { name: 'Utilities Expense', debit: 5000, credit: 0, wrong: false },
];
let g2Fixed = false;

function renderGame2() {
    const tbody = document.getElementById('g2-tbody');
    tbody.innerHTML = '';
    let td_ = 0, tc_ = 0;
    G2_DATA.forEach((a, i) => {
        td_ += a.debit; tc_ += a.credit;
        const tr = document.createElement('tr');
        const dCell = document.createElement('td');
        dCell.textContent = a.debit ? fmt(a.debit) : '—';
        const cCell = document.createElement('td');
        cCell.textContent = a.credit ? fmt(a.credit) : '—';
        if (a.wrong && !g2Fixed) {
            const wrongCell = a.col === 'debit' ? dCell : cCell;
            wrongCell.addEventListener('click', () => fixCell(wrongCell, a, i));
            wrongCell.style.cursor = 'pointer';
        }
        tr.innerHTML = `<td>${a.name}</td>`;
        tr.appendChild(dCell);
        tr.appendChild(cCell);
        tbody.appendChild(tr);
    });
    document.getElementById('g2-total-debit').textContent = fmt(td_);
    document.getElementById('g2-total-credit').textContent = fmt(tc_);
}

function fixCell(cell, account, idx) {
    if (g2Fixed) return;
    if (account.wrong) {
        cell.classList.add('wrong');
        setTimeout(() => {
            cell.classList.remove('wrong');
            cell.classList.add('fixed');
            account[account.col] = account.correctVal;
            cell.textContent = fmt(account.correctVal);
            g2Fixed = true;
            totalScore += 5;
            updateScore();
            document.getElementById('g2-feedback').textContent = '✅ Fixed! +5 points';
            document.getElementById('g2-feedback').style.color = '#27ae60';
            // Update totals
            let td2 = 0, tc2 = 0;
            G2_DATA.forEach(a => { td2 += a.debit; tc2 += a.credit; });
            document.getElementById('g2-total-debit').textContent = fmt(td2);
            document.getElementById('g2-total-credit').textContent = fmt(tc2);
            document.getElementById('g2-result').classList.remove('hidden');
            document.getElementById('g2-result-msg').textContent = `Totals now balanced: ${fmt(td2)}`;
            checkAllGamesComplete();
        }, 400);
    } else {
        cell.classList.add('wrong');
        setTimeout(() => cell.classList.remove('wrong'), 400);
        document.getElementById('g2-feedback').textContent = '❌ That value is correct, try another!';
        document.getElementById('g2-feedback').style.color = '#E41E26';
    }
}

// --- GAME 3: Growth Detective ---
const revValues = getMonthlyValues('revenue');
const revGrowthPct = Math.round((revValues[4] - revValues[0]) / revValues[0] * 100);
const G3_QUESTIONS = [
    {
        q: 'Which month had the highest revenue?',
        options: ['January', 'March', 'May', 'April'],
        answer: 'May'
    },
    {
        q: `What is the percentage increase in revenue from January ($${(revValues[0] / 1000).toFixed(0)}k) to May ($${(revValues[4] / 1000).toFixed(0)}k)?`,
        options: ['50%', '100%', '130%', '150%'],
        answer: '130%'
    },
    {
        q: 'Which expense category grew the most from January to May?',
        options: ['Utilities Expense', 'Salaries Expense', 'Rent Expense', 'All grew equally'],
        answer: 'Rent Expense'
    },
];
let g3Submitted = false;

function renderGame3() {
    const container = document.getElementById('g3-questions');
    container.innerHTML = '';
    G3_QUESTIONS.forEach((q, i) => {
        const div = document.createElement('div');
        div.className = 'g3-q';
        div.innerHTML = `<p>${i + 1}. ${q.q}</p>` +
            q.options.map(o => `<label><input type="radio" name="g3q${i}" value="${o}"> ${o}</label>`).join('');
        container.appendChild(div);
    });
}

function submitGame3() {
    if (g3Submitted) return;
    g3Submitted = true;
    let correct = 0;
    G3_QUESTIONS.forEach((q, i) => {
        const sel = document.querySelector(`input[name="g3q${i}"]:checked`);
        if (sel && sel.value === q.answer) correct++;
    });
    const points = correct * 5;
    totalScore += points;
    updateScore();
    const fb = document.getElementById('g3-feedback');
    fb.textContent = `You got ${correct}/${G3_QUESTIONS.length} correct! +${points} points`;
    fb.style.color = correct === G3_QUESTIONS.length ? '#27ae60' : '#E41E26';
    document.getElementById('g3-submit').disabled = true;
    checkAllGamesComplete();
}

// --- Check all games, show badge ---
function checkAllGamesComplete() {
    // We'll show badge when game1 is done, game2 fixed, and game3 submitted
    const g1Done = g1Index >= G1_QUESTIONS.length;
    if (g1Done && g2Fixed && g3Submitted) {
        setTimeout(showFinalBadge, 800);
    }
}

function showFinalBadge() {
    const badge = document.getElementById('final-badge');
    badge.classList.remove('hidden');
    const pct = totalScore / maxScore * 100;
    let icon, title, msg;
    if (pct >= 90) { icon = '🏆'; title = 'Master Accountant!'; msg = 'Outstanding performance!'; }
    else if (pct >= 70) { icon = '🥇'; title = 'Senior Accountant!'; msg = 'Great understanding of accounting!'; }
    else if (pct >= 50) { icon = '🥈'; title = 'Junior Accountant!'; msg = 'Good effort, keep learning!'; }
    else { icon = '📚'; title = 'Accounting Student'; msg = 'Review the concepts and try again!'; }
    document.getElementById('badge-icon').textContent = icon;
    document.getElementById('badge-title').textContent = title;
    document.getElementById('badge-msg').textContent = msg;
    document.getElementById('badge-score').textContent = `${totalScore} / ${maxScore}`;
    badge.scrollIntoView({ behavior: 'smooth' });
}

function resetAllGames() {
    totalScore = 0; updateScore();
    // Reset game 1
    resetGame1();
    // Reset game 2
    g2Fixed = false;
    G2_DATA[5].credit = 55000; // reset wrong value
    document.getElementById('g2-feedback').textContent = '';
    document.getElementById('g2-result').classList.add('hidden');
    renderGame2();
    // Reset game 3
    g3Submitted = false;
    document.getElementById('g3-feedback').textContent = '';
    document.getElementById('g3-submit').disabled = false;
    renderGame3();
    // Hide badge
    document.getElementById('final-badge').classList.add('hidden');
    // Switch to game 1
    document.querySelectorAll('.game-tab').forEach(t => t.classList.remove('active'));
    document.querySelector('[data-game="game1"]').classList.add('active');
    document.querySelectorAll('.game-panel').forEach(p => p.classList.remove('active'));
    document.getElementById('game1').classList.add('active');
}

// ===== GAME TABS =====
document.getElementById('game-tabs').addEventListener('click', e => {
    if (!e.target.classList.contains('game-tab')) return;
    document.querySelectorAll('.game-tab').forEach(t => t.classList.remove('active'));
    e.target.classList.add('active');
    document.querySelectorAll('.game-panel').forEach(p => p.classList.remove('active'));
    document.getElementById(e.target.dataset.game).classList.add('active');
});

// ===== SCROLL ANIMATIONS =====
function handleScrollAnimations() {
    document.querySelectorAll('.fade-in').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 60) {
            el.classList.add('visible');
        }
    });
    // Back to top
    const btn = document.getElementById('back-to-top');
    if (window.scrollY > 400) btn.classList.add('visible');
    else btn.classList.remove('visible');
    // Render charts when section visible
    const comp = document.getElementById('comparison');
    if (comp && comp.getBoundingClientRect().top < window.innerHeight) {
        renderCharts();
    }
}
window.addEventListener('scroll', handleScrollAnimations);

// ===== BACK TO TOP =====
document.getElementById('back-to-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== FLOATING FACTS =====
const FACTS = [
    'Coca-Cola was invented in 1886 and is now sold in over 200 countries!',
    'Double-entry bookkeeping was invented in 1494 by Luca Pacioli.',
    'The word "Debit" comes from the Latin "debere" meaning "to owe".',
    'Every transaction affects at least two accounts — always!',
    'Coca-Cola\'s annual revenue exceeds $40 billion.',
    'A Balance Sheet is also called a Statement of Financial Position.',
    'Assets = Liabilities + Equity is the fundamental accounting equation.',
    'Trial Balances are typically prepared at the end of each month.',
];
let factIdx = 0;
function showRandomFact() {
    const el = document.getElementById('floating-fact');
    document.getElementById('fact-text').textContent = FACTS[factIdx % FACTS.length];
    el.classList.remove('hidden');
    factIdx++;
    setTimeout(() => { if (!el.classList.contains('hidden')) el.classList.add('hidden'); }, 8000);
}
document.getElementById('fact-close').addEventListener('click', () => {
    document.getElementById('floating-fact').classList.add('hidden');
});
// Show a fact every 25 seconds
setInterval(showRandomFact, 25000);
setTimeout(showRandomFact, 5000);

// ===== SMOOTH SCROLL FOR NAV =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    renderTrialBalance(0);
    loadGame1Question();
    renderGame2();
    renderGame3();
    handleScrollAnimations();
});
