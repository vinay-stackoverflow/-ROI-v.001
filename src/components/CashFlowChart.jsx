import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../utils/calculations';

function formatYAxis(value) {
  if (Math.abs(value) >= 1000) {
    return '$' + (value / 1000).toFixed(0) + 'k';
  }
  return '$' + value;
}

function mergeData(dataA, dataB) {
  const maxLen = Math.max(dataA.length, dataB.length);
  const merged = [];
  for (let i = 0; i < maxLen; i++) {
    merged.push({
      month: i + 1,
      'Scenario A': dataA[i] ? dataA[i].cashFlow : undefined,
      'Scenario B': dataB[i] ? dataB[i].cashFlow : undefined,
    });
  }
  return merged;
}

function CustomTooltip({ active, payload, label }) {
  if (active && payload && payload.length) {
    return (
      <div className="chart-tooltip">
        <p className="tooltip-month">Month {label}</p>
        {payload.map((entry) => (
          <p key={entry.name} className="tooltip-value" style={{ color: entry.color }}>
            {entry.name}: {formatCurrency(entry.value)}
          </p>
        ))}
      </div>
    );
  }
  return null;
}

function CashFlowChart({ dataA, dataB }) {
  const merged = mergeData(dataA, dataB);

  return (
    <div className="card">
      <h2 className="card-title">Cumulative Cash Flow — A vs B</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={merged} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis
            dataKey="month"
            label={{ value: 'Month', position: 'insideBottomRight', offset: -10, fontSize: 12 }}
            tick={{ fontSize: 12 }}
          />
          <YAxis tickFormatter={formatYAxis} tick={{ fontSize: 12 }} width={60} />
          <Tooltip content={<CustomTooltip />} />
          <Legend verticalAlign="top" height={32} />
          <ReferenceLine
            y={0}
            stroke="#94a3b8"
            strokeDasharray="6 3"
            label={{ value: 'Break-even', position: 'insideTopLeft', fontSize: 11, fill: '#94a3b8' }}
          />
          <Line
            type="monotone"
            dataKey="Scenario A"
            stroke="#2563eb"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: '#2563eb' }}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="Scenario B"
            stroke="#f97316"
            strokeWidth={2.5}
            dot={false}
            activeDot={{ r: 5, fill: '#f97316' }}
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default CashFlowChart;
