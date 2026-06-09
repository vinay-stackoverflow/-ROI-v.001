import { useState, useMemo } from 'react';
import InputForm from './components/InputForm';
import Results from './components/Results';
import ComparisonResults from './components/ComparisonResults';
import CashFlowChart from './components/CashFlowChart';
import MonthlyBreakdownTable from './components/MonthlyBreakdownTable';
import {
  calcMonthlyNetProfit,
  calcCashFlowData,
  calcPaybackPeriod,
  calcTotalNetProfit,
  calcROI,
  calcMonthlyBreakdown,
} from './utils/calculations';

const DEFAULT_A = {
  initialInvestment: 100000,
  monthlyRevenue: 15000,
  monthlyCosts: 5000,
  period: 12,
};

const DEFAULT_B = {
  initialInvestment: 80000,
  monthlyRevenue: 12000,
  monthlyCosts: 4000,
  period: 24,
};

function computeResults(values) {
  const monthlyNetProfit = calcMonthlyNetProfit(values.monthlyRevenue, values.monthlyCosts);
  const totalNetProfit   = calcTotalNetProfit(values.initialInvestment, monthlyNetProfit, values.period);
  const roi              = calcROI(totalNetProfit, values.initialInvestment);
  const paybackPeriod    = calcPaybackPeriod(values.initialInvestment, monthlyNetProfit);
  const cashFlowData     = calcCashFlowData(values.initialInvestment, monthlyNetProfit, values.period);
  return { monthlyNetProfit, totalNetProfit, roi, paybackPeriod, cashFlowData };
}

function App() {
  const [activeTab, setActiveTab] = useState('A');
  const [valuesA, setValuesA] = useState(DEFAULT_A);
  const [valuesB, setValuesB] = useState(DEFAULT_B);

  const resultsA = useMemo(() => computeResults(valuesA), [valuesA]);
  const resultsB = useMemo(() => computeResults(valuesB), [valuesB]);

  const breakdownA = useMemo(() =>
    calcMonthlyBreakdown(valuesA.initialInvestment, valuesA.monthlyRevenue, valuesA.monthlyCosts, valuesA.period),
    [valuesA]
  );
  const breakdownB = useMemo(() =>
    calcMonthlyBreakdown(valuesB.initialInvestment, valuesB.monthlyRevenue, valuesB.monthlyCosts, valuesB.period),
    [valuesB]
  );

  const activeValues  = activeTab === 'A' ? valuesA  : valuesB;
  const activeResults = activeTab === 'A' ? resultsA : resultsB;
  const setActive     = activeTab === 'A' ? setValuesA : setValuesB;

  return (
    <div className="app-wrapper">
      <header className="app-header">
        <h1>Business ROI Calculator</h1>
        <p>Enter details for Scenario A and Scenario B, then compare results side by side.</p>
      </header>

      <main className="app-layout">

        {/* LEFT — tabbed input panel */}
        <aside className="col-left">
          <div className="tab-bar">
            <button
              className={`tab-btn${activeTab === 'A' ? ' tab-btn--active' : ''}`}
              onClick={() => setActiveTab('A')}
            >
              Scenario A
            </button>
            <button
              className={`tab-btn${activeTab === 'B' ? ' tab-btn--active' : ''}`}
              onClick={() => setActiveTab('B')}
            >
              Scenario B
            </button>
          </div>

          <InputForm
            key={activeTab}
            label={`Scenario ${activeTab}`}
            values={activeValues}
            onChange={setActive}
          />
        </aside>

        {/* RIGHT — results, comparison, chart, breakdown */}
        <section className="col-right">
          <Results
            label={`Scenario ${activeTab}`}
            roi={activeResults.roi}
            paybackPeriod={activeResults.paybackPeriod}
            totalNetProfit={activeResults.totalNetProfit}
            monthlyNetProfit={activeResults.monthlyNetProfit}
          />

          <ComparisonResults resultsA={resultsA} resultsB={resultsB} />

          <CashFlowChart
            dataA={resultsA.cashFlowData}
            dataB={resultsB.cashFlowData}
          />

          <MonthlyBreakdownTable rowsA={breakdownA} rowsB={breakdownB} />
        </section>

      </main>
    </div>
  );
}

export default App;
