import { formatCurrency, formatPercent } from '../utils/calculations';

function winner(a, b, higherIsBetter = true) {
  if (a === b) return 'tie';
  if (higherIsBetter) return a > b ? 'A' : 'B';
  return a < b ? 'A' : 'B';
}

function paybackNum(p) {
  return p === 'Never' ? Infinity : p;
}

function ComparisonResults({ resultsA, resultsB }) {
  const roiWinner        = winner(resultsA.roi, resultsB.roi);
  const profitWinner     = winner(resultsA.totalNetProfit, resultsB.totalNetProfit);
  const monthlyWinner    = winner(resultsA.monthlyNetProfit, resultsB.monthlyNetProfit);
  const paybackWinner    = winner(paybackNum(resultsA.paybackPeriod), paybackNum(resultsB.paybackPeriod), false);

  function cellClass(metricWinner, scenario) {
    if (metricWinner === 'tie') return 'cmp-cell';
    return metricWinner === scenario ? 'cmp-cell cmp-cell--winner' : 'cmp-cell cmp-cell--loser';
  }

  const rows = [
    {
      label: 'ROI',
      a: formatPercent(resultsA.roi),
      b: formatPercent(resultsB.roi),
      w: roiWinner,
    },
    {
      label: 'Payback Period',
      a: resultsA.paybackPeriod === 'Never' ? 'Never' : `${resultsA.paybackPeriod} mo`,
      b: resultsB.paybackPeriod === 'Never' ? 'Never' : `${resultsB.paybackPeriod} mo`,
      w: paybackWinner,
    },
    {
      label: 'Total Net Profit',
      a: formatCurrency(resultsA.totalNetProfit),
      b: formatCurrency(resultsB.totalNetProfit),
      w: profitWinner,
    },
    {
      label: 'Monthly Net Profit',
      a: formatCurrency(resultsA.monthlyNetProfit),
      b: formatCurrency(resultsB.monthlyNetProfit),
      w: monthlyWinner,
    },
  ];

  return (
    <div className="card">
      <h2 className="card-title">Comparison — Scenario A vs Scenario B</h2>
      <table className="cmp-table">
        <thead>
          <tr>
            <th className="cmp-th cmp-th--metric">Metric</th>
            <th className="cmp-th cmp-th--a">Scenario A</th>
            <th className="cmp-th cmp-th--b">Scenario B</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="cmp-row">
              <td className="cmp-label">{row.label}</td>
              <td className={cellClass(row.w, 'A')}>
                {row.a}
                {row.w === 'A' && <span className="cmp-badge cmp-badge--a">Better</span>}
              </td>
              <td className={cellClass(row.w, 'B')}>
                {row.b}
                {row.w === 'B' && <span className="cmp-badge cmp-badge--b">Better</span>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ComparisonResults;
