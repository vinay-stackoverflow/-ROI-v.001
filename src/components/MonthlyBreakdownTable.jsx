import { useState } from 'react';
import { formatCurrency, formatPercent } from '../utils/calculations';

function MonthlyBreakdownTable({ rowsA, rowsB }) {
  const [activeScenario, setActiveScenario] = useState('A');
  const rows = activeScenario === 'A' ? rowsA : rowsB;

  function rowClass(row) {
    if (row.isBreakEven) return 'breakdown-row breakdown-row--breakeven';
    if (row.isProfit)    return 'breakdown-row breakdown-row--profit';
    return 'breakdown-row';
  }

  return (
    <div className="card">
      {/* Header + toggle in one line */}
      <div className="breakdown-header">
        <h2 className="card-title" style={{ margin: 0 }}>Monthly Breakdown</h2>
        <div className="breakdown-toggle">
          <button
            className={`toggle-btn${activeScenario === 'A' ? ' toggle-btn--active toggle-btn--a' : ''}`}
            onClick={() => setActiveScenario('A')}
          >
            Scenario A
          </button>
          <button
            className={`toggle-btn${activeScenario === 'B' ? ' toggle-btn--active toggle-btn--b' : ''}`}
            onClick={() => setActiveScenario('B')}
          >
            Scenario B
          </button>
        </div>
      </div>

      {/* Legend */}
      <div className="breakdown-legend">
        <span className="legend-dot legend-dot--breakeven" />
        <span className="legend-label">Break-even month</span>
        <span className="legend-dot legend-dot--profit" />
        <span className="legend-label">Profit month</span>
      </div>

      <div className="breakdown-scroll">
        <table className="breakdown-table">
          <thead>
            <tr>
              <th>Month</th>
              <th>Monthly Cost</th>
              <th>Monthly Revenue</th>
              <th>Net Profit</th>
              <th>% Profit</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.monthLabel} className={rowClass(row)}>
                <td className="bd-month">
                  {row.monthLabel}
                  {row.isBreakEven && <span className="bd-badge bd-badge--breakeven">Break-even</span>}
                </td>
                <td>{formatCurrency(row.monthlyCosts)}</td>
                <td>{formatCurrency(row.monthlyRevenue)}</td>
                <td className={row.netProfit >= 0 ? 'bd-positive' : 'bd-negative'}>
                  {formatCurrency(row.netProfit)}
                </td>
                <td className={`bd-pct${row.isProfit || row.isBreakEven ? ' bd-pct--highlight' : ''}`}>
                  {formatPercent(row.pctProfit)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MonthlyBreakdownTable;
