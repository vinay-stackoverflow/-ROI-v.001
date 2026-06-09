import { formatCurrency, formatPercent } from '../utils/calculations';

function Results({ roi, paybackPeriod, totalNetProfit, monthlyNetProfit }) {
  const paybackLabel =
    paybackPeriod === 'Never' ? 'Never' : `${paybackPeriod} months`;

  const roiPositive = roi >= 0;

  return (
    <div className="card">
      <h2 className="card-title">Results</h2>

      <div className="metrics-grid">
        <div className="metric">
          <span className="metric-label">ROI</span>
          <span className={`metric-value ${roiPositive ? 'positive' : 'negative'}`}>
            {formatPercent(roi)}
          </span>
        </div>

        <div className="metric">
          <span className="metric-label">Payback Period</span>
          <span className="metric-value">{paybackLabel}</span>
        </div>

        <div className="metric">
          <span className="metric-label">Total Net Profit</span>
          <span className={`metric-value ${totalNetProfit >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(totalNetProfit)}
          </span>
        </div>

        <div className="metric">
          <span className="metric-label">Monthly Net Profit</span>
          <span className={`metric-value ${monthlyNetProfit >= 0 ? 'positive' : 'negative'}`}>
            {formatCurrency(monthlyNetProfit)}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Results;
