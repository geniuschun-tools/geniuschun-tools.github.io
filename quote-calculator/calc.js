// Money is kept in whole cents. Quantities and percentages allow up to 4 decimals.
(function (root) {
  function scaled(v, places) {
    const s = String(v ?? '').trim().replace(/[,\s$€£]/g, '');
    if (s === '') return 0n;
    const m = /^(\d*)(?:\.(\d*))?$/.exec(s);
    if (!m || (!m[1] && !m[2])) return null;
    const f = (m[2] || '');
    if (/[1-9]/.test(f.slice(places))) return null;
    return BigInt((m[1] || '0') + f.slice(0, places).padEnd(places, '0'));
  }
  const div = (n, d) => (n + d / 2n) / d; // half up, no negatives reach here
  const pct = (cents, p) => div(cents * p, 1000000n);
  function calc(q) {
    const errors = [];
    const lines = q.items.map((it, i) => {
      const n = scaled(it.qty, 4), u = scaled(it.price, 2);
      if (n === null) errors.push('Line ' + (i + 1) + ': check the quantity.');
      if (u === null) errors.push('Line ' + (i + 1) + ': check the unit price (2 decimals at most).');
      return n === null || u === null ? 0n : div(n * u, 10000n);
    });
    const P = {};
    for (const [k, label] of [['discount', 'discount'], ['fee', 'extra fee'], ['tax', 'tax'], ['deposit', 'deposit']]) {
      P[k] = scaled(q[k], 4);
      if (P[k] === null) { errors.push('Check the ' + label + ' percentage.'); P[k] = 0n; }
      if ((k === 'discount' || k === 'deposit') && P[k] > 1000000n) { errors.push('The ' + label + ' can\'t be over 100%.'); P[k] = 0n; }
    }
    const subtotal = lines.reduce((a, b) => a + b, 0n);
    const discount = pct(subtotal, P.discount);
    const fee = pct(subtotal - discount, P.fee);
    const taxable = subtotal - discount + fee;
    const tax = pct(taxable, P.tax);
    const total = taxable + tax;
    const deposit = pct(total, P.deposit);
    return { errors, lines, subtotal, discount, fee, tax, total, deposit, balance: total - deposit };
  }
  function money(c) {
    const s = c.toString().padStart(3, '0');
    return s.slice(0, -2).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '.' + s.slice(-2);
  }
  function endDate(iso, days) {
    const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(iso || '');
    if (!m || !/^\d{1,4}$/.test(String(days).trim())) return '';
    return new Date(Date.UTC(+m[1], m[2] - 1, +m[3] + Number(days))).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' });
  }
  root.QuoteCalc = { calc, money, endDate, cents: v => scaled(v, 2) };
})(typeof window === 'undefined' ? globalThis : window);
