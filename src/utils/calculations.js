export function calcMonthlyNetProfit(monthlyRevenue, monthlyCosts) {
  return monthlyRevenue - monthlyCosts;
}

export function calcCashFlowData(initialInvestment, monthlyNetProfit, period) {
  const data = [];
  for (let month = 1; month <= period; month++) {
    data.push({
      month,
      cashFlow: monthlyNetProfit * month - initialInvestment,
    });
  }
  return data;
}

export function calcPaybackPeriod(initialInvestment, monthlyNetProfit) {
  if (monthlyNetProfit <= 0) return 'Never';
  return Math.ceil(initialInvestment / monthlyNetProfit);
}

export function calcTotalNetProfit(initialInvestment, monthlyNetProfit, period) {
  return monthlyNetProfit * period - initialInvestment;
}

export function calcROI(totalNetProfit, initialInvestment) {
  if (initialInvestment === 0) return 0;
  return (totalNetProfit / initialInvestment) * 100;
}

// Returns one row per month for the breakdown table.
// startDate: a JS Date representing the first month (defaults to current month).
export function calcMonthlyBreakdown(initialInvestment, monthlyRevenue, monthlyCosts, period, startDate) {
  const base = startDate || new Date();
  const monthlyNetProfit = monthlyRevenue - monthlyCosts;
  const rows = [];

  for (let i = 0; i < period; i++) {
    const d = new Date(base.getFullYear(), base.getMonth() + i, 1);
    const monthLabel = d.toLocaleDateString('en-US', { month: 'short', year: '2-digit' })
      .replace(' ', '-'); // e.g. "Jun-25"

    const cumulativeCashFlow = monthlyNetProfit * (i + 1) - initialInvestment;
    // % profit = net profit this month as % of initial investment
    const pctProfit = initialInvestment > 0
      ? (monthlyNetProfit / initialInvestment) * 100
      : 0;

    // Break-even month: the first month where cumulative cash flow crosses 0
    const prevCumulative = monthlyNetProfit * i - initialInvestment;
    const isBreakEven = prevCumulative < 0 && cumulativeCashFlow >= 0;
    const isProfit = cumulativeCashFlow > 0 && !isBreakEven;

    rows.push({
      monthLabel,
      monthlyCosts,
      monthlyRevenue,
      netProfit: monthlyNetProfit,
      pctProfit,
      cumulativeCashFlow,
      isBreakEven,
      isProfit,
    });
  }
  return rows;
}

export function formatCurrency(value) {
  return '$' + Math.round(value).toLocaleString('en-US');
}

export function formatPercent(value) {
  return value.toFixed(1) + '%';
}
